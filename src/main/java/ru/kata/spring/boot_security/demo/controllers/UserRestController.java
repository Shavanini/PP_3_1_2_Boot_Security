package ru.kata.spring.boot_security.demo.controllers;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import ru.kata.spring.boot_security.demo.dto.UserResponseDto;
import ru.kata.spring.boot_security.demo.model.User;

@RestController
public class UserRestController {

    @GetMapping("/api/user")
    public UserResponseDto getCurrentUser(@AuthenticationPrincipal User user) {
        return UserResponseDto.fromUser(user);
    }
}