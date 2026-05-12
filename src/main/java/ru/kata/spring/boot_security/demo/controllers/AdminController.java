package ru.kata.spring.boot_security.demo.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import ru.kata.spring.boot_security.demo.model.Role;
import ru.kata.spring.boot_security.demo.model.User;
import ru.kata.spring.boot_security.demo.repositories.RoleRepository;
import ru.kata.spring.boot_security.demo.service.UserService;

import java.security.Principal;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Controller
@RequestMapping("/admin")
public class AdminController {

    private final UserService userService;
    private final RoleRepository roleRepository;

    public AdminController(UserService userService, RoleRepository roleRepository) {
        this.userService = userService;
        this.roleRepository = roleRepository;
    }

    @GetMapping
    public String adminPage(Model model, Principal principal) {
        User currentUser = userService.findByUsername(principal.getName());

        model.addAttribute("currentUser", currentUser);
        model.addAttribute("users", userService.findAll());
        model.addAttribute("allRoles", roleRepository.findAll());
        model.addAttribute("user", new User());

        return "admin";
    }

    @PostMapping
    public String createUser(@ModelAttribute("user") User user,
                             @RequestParam(value = "roles", required = false) List<Long> roleIds) {
        user.setRoles(getRolesByIds(roleIds));
        userService.save(user);

        return "redirect:/admin";
    }

    @PostMapping("/update")
    public String updateUser(@ModelAttribute User user,
                             @RequestParam(value = "roles", required = false) List<Long> roleIds) {
        user.setRoles(getRolesByIds(roleIds));
        userService.update(user);

        return "redirect:/admin";
    }

    @PostMapping("/delete")
    public String deleteUser(@RequestParam Long id) {
        userService.deleteById(id);

        return "redirect:/admin";
    }

    private Set<Role> getRolesByIds(List<Long> roleIds) {
        Set<Role> roles = new HashSet<>();

        if (roleIds != null) {
            for (Long id : roleIds) {
                roleRepository.findById(id).ifPresent(roles::add);
            }
        }

        return roles;
    }
}