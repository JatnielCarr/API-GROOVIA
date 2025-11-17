const express = require('express');
const { getDocuments, getDocument, createDocument, updateDocument, deleteDocument } = require('../../config/firebase/firestore');
const { verifyToken, requireRole } = require('../../middleware/authMiddleware');

const router = express.Router();
const COLLECTION_NAME = 'academias';

/**
 * @swagger
 * tags:
 *   name: Academias
 *   description: Gestión de academias de baile
 */

/**
 * @swagger
 * /api/academias:
 *   get:
 *     summary: Obtener todas las academias
 *     tags: [Academias]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *       - in: query
 *         name: style
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de academias
 *   post:
 *     summary: Crear nueva academia
 *     tags: [Academias]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Academia'
 *     responses:
 *       201:
 *         description: Academia creada exitosamente
 */
// GET /api/academias - Obtener todas las academias
router.get('/', async (req, res) => {
  try {
    const { limit = 10, city, style } = req.query;
    const constraints = [];

    if (city) {
      constraints.push([where('location.city', '==', city)]);
    }

    if (style) {
      constraints.push([where('styles', 'array-contains', style)]);
    }

    const result = await getDocuments(COLLECTION_NAME, constraints);

    res.json({
      success: true,
      data: result.documents,
      error: result.error
    });
  } catch (error) {
    console.error('Error obteniendo academias:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

/**
 * @swagger
 * /api/academias/{id}:
 *   get:
 *     summary: Obtener academia específica
 *     tags: [Academias]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Academia encontrada
 *       404:
 *         description: Academia no encontrada
 *   put:
 *     summary: Actualizar academia
 *     tags: [Academias]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Academia'
 *     responses:
 *       200:
 *         description: Academia actualizada
 *   delete:
 *     summary: Eliminar academia
 *     tags: [Academias]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Academia eliminada
 */
// GET /api/academias/:id - Obtener academia específica
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await getDocument(COLLECTION_NAME, id);

    if (result.error) {
      return res.status(404).json({
        success: false,
        message: 'Academia no encontrada',
        error: result.error
      });
    }

    res.json({
      success: true,
      data: result.document
    });
  } catch (error) {
    console.error('Error obteniendo academia:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

// POST /api/academias - Crear nueva academia
router.post('/', verifyToken, async (req, res) => {
  try {
    const academiaData = req.body;

    // Validar datos requeridos
    if (!academiaData.nombre || !academiaData.direccion) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y dirección son requeridos'
      });
    }

    // Agregar timestamp de creación
    academiaData.createdAt = new Date();
    academiaData.updatedAt = new Date();

    const result = await createDocument(COLLECTION_NAME, academiaData);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: 'Error creando academia',
        error: result.error
      });
    }

    res.status(201).json({
      success: true,
      message: 'Academia creada exitosamente',
      data: { id: result.id }
    });
  } catch (error) {
    console.error('Error creando academia:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

// PUT /api/academias/:id - Actualizar academia
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const result = await updateDocument(COLLECTION_NAME, id, updateData);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: 'Error actualizando academia',
        error: result.error
      });
    }

    res.json({
      success: true,
      message: 'Academia actualizada exitosamente'
    });
  } catch (error) {
    console.error('Error actualizando academia:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

// DELETE /api/academias/:id - Eliminar academia
router.delete('/:id', verifyToken, requireRole(['admin', 'instructor']), async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteDocument(COLLECTION_NAME, id);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: 'Error eliminando academia',
        error: result.error
      });
    }

    res.json({
      success: true,
      message: 'Academia eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando academia:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

module.exports = router;
