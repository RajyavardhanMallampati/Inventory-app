package com.example.practice.controller;
import com.example.practice.entity.Stock;
import com.example.practice.repository.StockRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/stocks")
public class StockController {
    @Autowired
    private StockRepository repo;

    @PostMapping
    public Stock add(@RequestBody Stock s)
    {
        return repo.save(s);
    }

    @GetMapping
    public List<Stock> getAll(){
        return repo.findAll();
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id){
        repo.deleteById(id);
    }

}
