package com.example.assistant_backend.service;

import com.example.assistant_backend.model.User;
import com.example.assistant_backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    public User createUser(String name) {

        User user = new User(name);

        return repository.save(user);
    }

    public List<User> getUsers() {

        return repository.findAll();
    }

    public void deleteUser(Long id) {

        repository.deleteById(id);
    }
}