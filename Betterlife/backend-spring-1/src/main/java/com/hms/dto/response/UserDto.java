package com.hms.dto.response;

public class UserDto {
    private String _id;
    private String id;
    private String name;
    private String email;
    private String role;
    private boolean isActive;

    public UserDto() {}
    public UserDto(String _id, String id, String name, String email, String role, boolean isActive) {
        this._id = _id; this.id = id; this.name = name; this.email = email; this.role = role; this.isActive = isActive;
    }

    public String get_id() { return _id; }
    public void set_id(String _id) { this._id = _id; }
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public boolean isActive() { return isActive; }
    public void setActive(boolean active) { this.isActive = active; }

    public static UserDtoBuilder builder() { return new UserDtoBuilder(); }

    public static class UserDtoBuilder {
        private String _id;
        private String id;
        private String name;
        private String email;
        private String role;
        private boolean isActive;

        public UserDtoBuilder _id(String _id) { this._id = _id; return this; }
        public UserDtoBuilder id(String id) { this.id = id; return this; }
        public UserDtoBuilder name(String name) { this.name = name; return this; }
        public UserDtoBuilder email(String email) { this.email = email; return this; }
        public UserDtoBuilder role(String role) { this.role = role; return this; }
        public UserDtoBuilder isActive(boolean isActive) { this.isActive = isActive; return this; }

        public UserDto build() { return new UserDto(_id, id, name, email, role, isActive); }
    }
}
