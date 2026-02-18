package com.example.practice.repository;
import org.springframework.data.jpa.repository.JpaRepository;

import com.example.practice.entity.Stock;
public interface StockRepository extends JpaRepository<Stock, Integer> {

}
