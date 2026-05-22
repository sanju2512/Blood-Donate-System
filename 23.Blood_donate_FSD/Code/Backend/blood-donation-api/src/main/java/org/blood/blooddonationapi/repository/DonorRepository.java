package org.blood.blooddonationapi.repository;

import org.blood.blooddonationapi.model.Donor;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface DonorRepository extends MongoRepository<Donor, String> {}
