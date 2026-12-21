package com.example.form.service;

import com.example.form.entity.User;
import com.example.form.repository.UserRepository;
import org.springframework.stereotype.Service;

    @Service
    public class UserService {

        private final UserRepository userRepository;

        // Constructor injection
        public UserService(UserRepository userRepository) {
            this.userRepository = userRepository;
        }

        public User saveUser(User user) {
            // Add any business logic or validation here before saving
            return userRepository.save(user);
        }
    }

