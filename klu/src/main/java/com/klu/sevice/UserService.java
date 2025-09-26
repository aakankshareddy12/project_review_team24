package com.klu.sevice; // Adjust to your actual package structure

import com.klu.entity.User;
import com.klu.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service // Marks this as a Spring-managed service component
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    /**
     * Registers a new user with a unique email and encrypted password.
     * 
     * @param email the user's email address
     * @param rawPassword the plain text password
     * @return the newly created user
     * @throws Exception if email is already taken
     */
    public User signup(String email, String rawPassword) throws Exception {
        // Check if user with the same email already exists
        if (userRepository.findByEmail(email).isPresent()) {
            throw new Exception("Email already in use");
        }

        // Create new user and encode password
        User user = new User();
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword)); // bcrypt hash

        // Save to database and return
        return userRepository.save(user);
    }

    /**
     * Validates login credentials.
     * 
     * @param email the email input by user
     * @param rawPassword the raw password input by user
     * @return true if login is successful, false otherwise
     */
    public boolean login(String email, String rawPassword) {
        Optional<User> user = userRepository.findByEmail(email);

        // Check if user exists and password matches
        return user.isPresent() &&
               passwordEncoder.matches(rawPassword, user.get().getPassword());
    }

	public void registerUser(User user) {
		// TODO Auto-generated method stub
		
	}
}
