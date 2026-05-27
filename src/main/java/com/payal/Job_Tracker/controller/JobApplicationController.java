package com.payal.Job_Tracker.controller;

import com.payal.Job_Tracker.model.JobApplication;
import com.payal.Job_Tracker.repository.JobApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;



@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:3000")
public class JobApplicationController {

    @Autowired
    private JobApplicationRepository repository;

    @GetMapping
    public List<JobApplication> getAll() {

        return repository.findAll();
    }

    @PostMapping
    public JobApplication addJob(@RequestBody JobApplication job) {

        return repository.save(job);
    }

    @DeleteMapping("/{id}")
    public void deleteJob(@PathVariable Long id) {


        repository.deleteById(id);
    }

    @PutMapping("/{id}")
    public JobApplication updateJob(@PathVariable Long id, @RequestBody JobApplication job) {
        job.setId(id);

        return repository.save(job);
    }
}