import { Component, OnInit } from '@angular/core';
import { ProduitService, Produit } from '../services/produit.service';

@Component({
  selector: 'app-produits',
  templateUrl: './produits.html',
  styleUrls: ['./produits.css']
})
export class ProduitsComponent implements OnInit {

  produits: Produit[] = [];   
  nouveauProduit: Produit = { nom: '', prix: 0 }; 

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.chargerProduits();
  }

  
  chargerProduits(): void {
    this.produitService.getProduits().subscribe({
      next: (data) => this.produits = data,
      error: (err) => console.error('Erreur lors du chargement des produits', err)
    });
  }

  
  ajouterProduit(): void {
    if (!this.nouveauProduit.nom || this.nouveauProduit.prix <= 0) {
      alert('Nom et prix obligatoires');
      return;
    }
    this.produitService.addProduit(this.nouveauProduit).subscribe({
      next: () => {
        this.chargerProduits();
        this.nouveauProduit = { nom: '', prix: 0 }; // reset form
      },
      error: (err) => console.error('Erreur lors de l\'ajout', err)
    });
  }

  
  supprimerProduit(id?: number): void {
    if (!id) return;
    this.produitService.deleteProduit(id).subscribe({
      next: () => this.chargerProduits(),
      error: (err) => console.error('Erreur lors de la suppression', err)
    });
  }
}
