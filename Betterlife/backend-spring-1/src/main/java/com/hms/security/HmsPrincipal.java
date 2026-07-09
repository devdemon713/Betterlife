package com.hms.security;

import com.hms.entity.User;

/**
 * Custom principal that carries the authenticated User entity.
 */
public class HmsPrincipal {
    private final User user;

    public HmsPrincipal(User user) {
        this.user = user;
    }

    public User getUser() { return user; }

    public Long getId() {
        return user.getId();
    }

    public String getRole() {
        return user.getRole().name();
    }
}
