package com.ecocenter.backend.service;

import com.ecocenter.backend.entity.MaterialType;
import com.ecocenter.backend.repository.MaterialTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class MaterialTypeService {

    @Autowired private MaterialTypeRepository materialTypeRepository;

    public List<MaterialType> getAll() {
        return materialTypeRepository.findAll();
    }

    public MaterialType create(Map<String, String> body) {
        MaterialType m = new MaterialType();
        m.setName(body.get("name"));
        m.setDescription(body.getOrDefault("description", ""));
        m.setUnit(body.getOrDefault("unit", "kg"));
        return materialTypeRepository.save(m);
    }

    public MaterialType update(Long id, Map<String, String> body) {
        MaterialType m = materialTypeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Matériau introuvable."));
        if (body.containsKey("name")) m.setName(body.get("name"));
        if (body.containsKey("description")) m.setDescription(body.get("description"));
        if (body.containsKey("unit")) m.setUnit(body.get("unit"));
        return materialTypeRepository.save(m);
    }

    public void delete(Long id) {
        if (!materialTypeRepository.existsById(id)) {
            throw new RuntimeException("Matériau introuvable.");
        }
        materialTypeRepository.deleteById(id);
    }
}
