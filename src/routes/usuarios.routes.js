import { Router } from 'express';
import { 
  registrarUsuario,
  obtenerUsuarios,
  obtenerUsuarioPorId
} from '../controllers/usuarios.controller.js';

const router = Router();

router.post('/', registrarUsuario);
router.get('/', obtenerUsuarios);
router.get('/:id', obtenerUsuarioPorId);

export default router;