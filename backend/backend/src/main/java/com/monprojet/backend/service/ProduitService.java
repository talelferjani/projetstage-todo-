package com.monprojet.backend.service;

import com.monprojet.backend.exception.ResourceNotFoundException;
import com.monprojet.backend.model.Produit;
import com.monprojet.backend.repository.ProduitRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProduitService {

  private final ProduitRepository repo;

  public ProduitService(ProduitRepository repo) {
    this.repo = repo;
  }

  public List<Produit> getAll() {
    return repo.findAll();
  }

  public Produit getById(Long id) {
    return repo.findById(id)
      .orElseThrow(() -> new ResourceNotFoundException("Produit introuvable avec id : " + id));
  }

  public Produit create(Produit produit) {
    return repo.save(produit);
  }

  public Produit update(Long id, Produit produitDetails) {
    Produit produit = getById(id);
    produit.setNom(produitDetails.getNom());
    produit.setPrix(produitDetails.getPrix());
    return repo.save(produit);
  }

  public void delete(Long id) {
    Produit produit = getById(id);
    repo.delete(produit);
  }
}

