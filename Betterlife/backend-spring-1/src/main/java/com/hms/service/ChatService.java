package com.hms.service;

import com.hms.dto.request.ChatRequest;
import com.hms.exception.AppException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

/**
 * Calls the Gemini REST API directly (no SDK needed).
 * Mirrors the Node.js chatController fallback-model logic.
 */
@Service
public class ChatService {

    private static final Logger log = LoggerFactory.getLogger(ChatService.class);
    private static final int MAX_MESSAGE_CHARS = 8000;

    @Value("${app.gemini.api-key:}")
    private String geminiApiKey;

    @Value("${app.gemini.model:gemini-2.0-flash}")
    private String configuredModel;

    private final RestTemplate restTemplate = new RestTemplate();

    private List<String> getModelCandidates() {
        List<String> fallbacks = List.of(
                "gemini-2.0-flash",
                "gemini-2.0-flash-lite",
                "gemini-1.5-flash",
                "gemini-1.5-flash-latest",
                "gemini-1.5-pro",
                "gemini-1.5-pro-latest"
        );
        if (configuredModel != null && !configuredModel.isBlank()) {
            String model = configuredModel.trim();
            List<String> candidates = new java.util.ArrayList<>();
            candidates.add(model);
            fallbacks.stream().filter(m -> !m.equals(model)).forEach(candidates::add);
            return candidates;
        }
        return fallbacks;
    }

    @SuppressWarnings("unchecked")
    public String chat(ChatRequest req) {
        if (geminiApiKey == null || geminiApiKey.isBlank()) {
            throw AppException.internalError("Gemini API key is not configured on the server");
        }

        String message = req.getMessage();
        if (message == null || message.isBlank()) {
            throw AppException.badRequest("message is required");
        }
        if (message.length() > MAX_MESSAGE_CHARS) {
            throw AppException.badRequest("message must be at most " + MAX_MESSAGE_CHARS + " characters");
        }

        List<String> candidates = getModelCandidates();
        Exception lastError = null;

        for (String modelName : candidates) {
            String url = "https://generativelanguage.googleapis.com/v1beta/models/"
                    + modelName + ":generateContent?key=" + geminiApiKey;

            Map<String, Object> body = Map.of(
                    "contents", List.of(
                            Map.of("parts", List.of(Map.of("text", message)))
                    )
            );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

            try {
                ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
                Map<String, Object> responseBody = response.getBody();
                if (responseBody == null) continue;

                List<Map<String, Object>> candidates2 = (List<Map<String, Object>>) responseBody.get("candidates");
                if (candidates2 == null || candidates2.isEmpty()) return "(empty response)";

                Map<String, Object> content = (Map<String, Object>) candidates2.get(0).get("content");
                List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
                String reply = parts.stream()
                        .map(p -> (String) p.get("text"))
                        .reduce("", String::concat)
                        .trim();

                return reply.isEmpty() ? "(empty response)" : reply;

            } catch (HttpClientErrorException e) {
                if (e.getStatusCode() == HttpStatus.NOT_FOUND) {
                    lastError = e;
                    continue; // try next model
                }
                if (e.getStatusCode() == HttpStatus.UNAUTHORIZED || e.getStatusCode() == HttpStatus.FORBIDDEN) {
                    throw AppException.internalError("Gemini authentication failed. Check GEMINI_API_KEY.");
                }
                if (e.getStatusCode() == HttpStatus.TOO_MANY_REQUESTS) {
                    throw AppException.internalError("Gemini rate limit exceeded. Try again later.");
                }
                throw AppException.internalError("Gemini request failed: " + e.getMessage());
            } catch (Exception e) {
                lastError = e;
                log.error("Gemini error with model {}: {}", modelName, e.getMessage());
                throw AppException.internalError("Gemini request failed: " + e.getMessage());
            }
        }

        log.error("No supported Gemini model found. Tried: {}", candidates);
        throw AppException.internalError(
                "No supported Gemini model found. Set app.gemini.model in application.properties.");
    }
}
