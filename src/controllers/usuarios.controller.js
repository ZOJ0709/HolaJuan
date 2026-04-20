import { pool } from '../config/db.js';
import bcrypt from 'bcryptjs';

export const registrarUsuario = async (req, res) => {
  try {
    const {
      id_rol,
      nombres,
      apellidos,
      documento,
      email,
      telefono,
      Fecha_nacimiento,
      username,
      password,
      direccion,
      estado,
      tipo
    } = req.body;

    //Validar si ya existe
    const [existe] = await pool.query(
      `SELECT id_usuario FROM usuarios 
       WHERE email = ? OR documento = ? OR username = ?`,
      [email, documento, username]
    );

    if (existe.length > 0) {
      return res.status(400).json({
        mensaje: 'Usuario ya existe'
      });
    }

    //Encriptar contraseña
    const password_hash = await bcrypt.hash(password, 10);

    //Insertar usuario
    const [resultado] = await pool.query(
      `INSERT INTO usuarios
      (id_rol, nombres, apellidos, documento, email, telefono, Fecha_nacimiento, username, password_hash, direccion, estado, tipo)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id_rol,
        nombres,
        apellidos,
        documento,
        email,
        telefono,
        Fecha_nacimiento,
        username,
        password_hash,
        direccion,
        estado || 'ACTIVO',
        tipo || 'Admin'
      ]
    );

    res.status(201).json({
      mensaje: 'Usuario registrado correctamente',
      id: resultado.insertId
    });

  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al registrar usuario',
      error: error.message
    });
  }
};




// consultar Usuarios 

export const obtenerUsuarios = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT 
        id_usuario,
        id_rol,
        nombres,
        apellidos,
        documento,
        email,
        telefono,
        Fecha_nacimiento,
        username,
        direccion,
        estado,
        tipo
      FROM usuarios
      ORDER BY id_usuario DESC`
    );

    res.json(rows);

  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al obtener usuarios',
      error: error.message
    });
  }
};


//Obtener usuario por ID
export const obtenerUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      `SELECT 
        id_usuario,
        id_rol,
        nombres,
        apellidos,
        documento,
        email,
        telefono,
        Fecha_nacimiento,
        username,
        direccion,
        estado,
        tipo
      FROM usuarios
      WHERE id_usuario = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });
    }

    res.json(rows[0]);

  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al obtener usuario',
      error: error.message
    });
  }
};