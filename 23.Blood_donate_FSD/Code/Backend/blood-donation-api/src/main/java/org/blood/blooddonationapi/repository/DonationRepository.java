package org.blood.blooddonationapi.repository;

import org.blood.blooddonationapi.model.Donation;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface DonationRepository extends MongoRepository<Donation, String> {}
