package ru.kata.spring.boot_security.demo.dto;

import ru.kata.spring.boot_security.demo.model.User;

import java.util.Set;
import java.util.stream.Collectors;

public class UserResponseDto {

    private Long id;
    private String name;
    private String surname;
    private Integer age;
    private String username;
    private Set<RoleDto> roles;

    public UserResponseDto() {
    }

    public UserResponseDto(Long id,
                           String name,
                           String surname,
                           Integer age,
                           String username,
                           Set<RoleDto> roles) {
        this.id = id;
        this.name = name;
        this.surname = surname;
        this.age = age;
        this.username = username;
        this.roles = roles;
    }

    public static UserResponseDto fromUser(User user) {
        return new UserResponseDto(
                user.getId(),
                user.getName(),
                user.getSurname(),
                user.getAge(),
                user.getUsername(),
                user.getRoles()
                        .stream()
                        .map(RoleDto::fromRole)
                        .collect(Collectors.toSet())
        );
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getSurname() {
        return surname;
    }

    public Integer getAge() {
        return age;
    }

    public String getUsername() {
        return username;
    }

    public Set<RoleDto> getRoles() {
        return roles;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setSurname(String surname) {
        this.surname = surname;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setRoles(Set<RoleDto> roles) {
        this.roles = roles;
    }
}