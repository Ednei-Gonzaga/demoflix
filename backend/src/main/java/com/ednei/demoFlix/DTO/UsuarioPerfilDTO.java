package com.ednei.demoFlix.DTO;

import com.ednei.demoFlix.model.Usuario;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record UsuarioPerfilDTO(
        Long id,

        String nome,

        String email
) {
    public UsuarioPerfilDTO(Usuario user){
        this(user.getId(), user.getNome(), user.getEmail());
    }
}
