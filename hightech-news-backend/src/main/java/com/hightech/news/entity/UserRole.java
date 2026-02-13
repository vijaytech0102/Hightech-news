package com.hightech.news.entity;

public enum UserRole {
    ROLE_ADMIN("Administrator"),
    ROLE_USER("Regular User");

    private final String description;

    UserRole(String description) {
        this.description = description;
    }

    public String getDescription() {
        return description;
    }
}
