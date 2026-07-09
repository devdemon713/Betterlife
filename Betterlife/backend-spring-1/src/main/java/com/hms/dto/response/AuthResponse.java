package com.hms.dto.response;

public class AuthResponse {
    private String token;
    private String role;
    private String name;
    private UserDto user;
    private String message;

    public AuthResponse() {}
    public AuthResponse(String token, String role, String name, UserDto user, String message) {
        this.token = token; this.role = role; this.name = name; this.user = user; this.message = message;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public UserDto getUser() { return user; }
    public void setUser(UserDto user) { this.user = user; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public static AuthResponseBuilder builder() { return new AuthResponseBuilder(); }

    public static class AuthResponseBuilder {
        private String token;
        private String role;
        private String name;
        private UserDto user;
        private String message;

        public AuthResponseBuilder token(String token) { this.token = token; return this; }
        public AuthResponseBuilder role(String role) { this.role = role; return this; }
        public AuthResponseBuilder name(String name) { this.name = name; return this; }
        public AuthResponseBuilder user(UserDto user) { this.user = user; return this; }
        public AuthResponseBuilder message(String message) { this.message = message; return this; }

        public AuthResponse build() { return new AuthResponse(token, role, name, user, message); }
    }
}
