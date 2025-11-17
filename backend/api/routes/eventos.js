const express = require('express');
const { getDocuments, getDocument, createDocument, updateDocument, deleteDocument } = require('../../config/firebase/firestore');
const { verifyToken, requireRole } = require('../../middleware/authMiddleware');

const router = express.Router();
const COLLECTION_NAME = 'eventos';

/**
 * @swagger
 * tags:
 *   name: Eventos
 *   description: Gestión de eventos de baile
 */

/**
 * @swagger
 * /api/eventos:
 *   get:
 *     summary: Obtener todos los eventos
 *     tags: [Eventos]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *       - in: query
 *         name: style
 *         schema:
 *           type: string
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Lista de eventos
 *   post:
 *     summary: Crear nuevo evento
 *     tags: [Eventos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Evento'
 *     responses:
 *       201:
 *         description: Evento creado exitosamente
 */
// GET /api/eventos - Obtener todos los eventos
router.get('/', async (req, res) => {
  try {
    const { limit = 10, city, style, date } = req.query;
    const constraints = [];

    if (city) {
      constraints.push([where('location.city', '==', city)]);
    }

    if (style) {
      constraints.push([where('styles', 'array-contains', style)]);
    }

    if (date) {
      // Filtrar por fecha específica
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      
      constraints.push([where('date', '>=', startDate)]);
      constraints.push([where('date', '<', endDate)]);
    }

    const result = await getDocuments(COLLECTION_NAME, constraints);

    res.json({
      success: true,
      data: result.documents,
      error: result.error
    });
  } catch (error) {
    console.error('Error obteniendo eventos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

/**
 * @swagger
 * /api/eventos/{id}:
 *   get:
 *     summary: Obtener evento específico
 *     tags: [Eventos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Evento encontrado
 *       404:
 *         description: Evento no encontrado
 *   put:
 *     summary: Actualizar evento
 *     tags: [Eventos]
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
 *             $ref: '#/components/schemas/Evento'
 *     responses:
 *       200:
 *         description: Evento actualizado
 *   delete:
 *     summary: Eliminar evento
 *     tags: [Eventos]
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
 *         description: Evento eliminado
 */
// GET /api/eventos/:id - Obtener evento específico
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await getDocument(COLLECTION_NAME, id);

    if (result.error) {
      return res.status(404).json({
        success: false,
        message: 'Evento no encontrado',
        error: result.error
      });
    }

    res.json({
      success: true,
      data: result.document
    });
  } catch (error) {
    console.error('Error obteniendo evento:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

// POST /api/eventos - Crear nuevo evento
router.post('/', verifyToken, async (req, res) => {
  try {
    const eventoData = req.body;

    // Validar datos requeridos
    if (!eventoData.titulo || !eventoData.fecha || !eventoData.ubicacion) {
      return res.status(400).json({
        success: false,
        message: 'Título, fecha y ubicación son requeridos'
      });
    }

    // Agregar timestamp de creación
    eventoData.createdAt = new Date();
    eventoData.updatedAt = new Date();

    const result = await createDocument(COLLECTION_NAME, eventoData);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: 'Error creando evento',
        error: result.error
      });
    }

    res.status(201).json({
      success: true,
      message: 'Evento creado exitosamente',
      data: { id: result.id }
    });
  } catch (error) {
    console.error('Error creando evento:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

// PUT /api/eventos/:id - Actualizar evento
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const result = await updateDocument(COLLECTION_NAME, id, updateData);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: 'Error actualizando evento',
        error: result.error
      });
    }

    res.json({
      success: true,
      message: 'Evento actualizado exitosamente'
    });
  } catch (error) {
    console.error('Error actualizando evento:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

// DELETE /api/eventos/:id - Eliminar evento
router.delete('/:id', verifyToken, requireRole(['admin', 'instructor']), async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteDocument(COLLECTION_NAME, id);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: 'Error eliminando evento',
        error: result.error
      });
    }

    res.json({
      success: true,
      message: 'Evento eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando evento:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
});

module.exports = router;
