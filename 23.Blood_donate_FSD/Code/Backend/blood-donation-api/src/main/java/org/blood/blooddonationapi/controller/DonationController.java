package org.blood.blooddonationapi.controller;

import org.blood.blooddonationapi.model.Donation;
import org.blood.blooddonationapi.service.DonationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/donations")
public class DonationController {

    @Autowired
    private DonationService donationService;

    @PostMapping
    public Donation addDonation(@RequestBody Donation donation) {
        return donationService.saveDonation(donation);
    }

    @GetMapping
    public List<Donation> getAllDonations() {
        return donationService.getAllDonations();
    }
}
