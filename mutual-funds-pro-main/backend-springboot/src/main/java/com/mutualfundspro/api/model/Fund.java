package com.mutualfundspro.api.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "funds")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Fund {
    @Id
    private String id;
    
    private String name;
    private String category;
    private String riskLevel;
    private Double nav;
    private Double returns1Y;
    private Double returns3Y;
    private Double returns5Y;
    private Integer rating;
    
    @Column(length = 1000)
    private String description;
    
    private String fundManager;
    private Double expenseRatio;
}
