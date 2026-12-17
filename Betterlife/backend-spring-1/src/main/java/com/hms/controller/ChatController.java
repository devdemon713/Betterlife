package com.hms.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hms.dto.request.ChatRequest;
import com.hms.service.ChatService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping("/gemini")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, String>> chat(@Valid @RequestBody ChatRequest req) {
        String reply = chatService.chat(req);
        return ResponseEntity.ok(Map.of("reply", reply));
    }
}








