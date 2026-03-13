package com.example.assistant_backend.controller;

import com.example.assistant_backend.model.User;
import com.example.assistant_backend.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @PostMapping
    public User createUser(@RequestBody Map<String,String> body){

        String name = body.get("name");

        return service.createUser(name);
    }

    @GetMapping
    public List<User> getUsers(){
        return service.getUsers();
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id){
        service.deleteUser(id);
    }

}