const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');
const { auth } = require('../middlewares/auth');
const { checkPermission } = require('../middlewares/rbac');

// ============================================================
// Todas las rutas requieren autenticación
// ============================================================
router.use(auth);

// ============================================================
// 1️⃣ RUTAS API (específicas — van primero)
// ⚠️ Deben ir antes de /:id para no colisionar
// ============================================================

// Búsqueda de productos para el formulario de venta
router.get(
  '/api/products/search',
  checkPermission('create_sale'),
  saleController.searchProducts
);

// Datos de una cotización para precargar el formulario de venta
router.get(
  '/api/quotations/:id/data',
  checkPermission('create_sale'),
  saleController.getQuotationData
);

// ============================================================
// 2️⃣ RUTAS CRUD ESPECÍFICAS (van primero)
// ============================================================

// Listado
router.get('/', checkPermission('view_sales'), saleController.index);

// Crear (formulario) — ⚠️ antes de /:id
router.get('/create', checkPermission('create_sale'), saleController.create);

// Crear (POST)
router.post('/', checkPermission('create_sale'), saleController.store);

// ============================================================
// 3️⃣ RUTAS CON :id Y SUFIJO ESPECÍFICO
// ⚠️ Van antes de GET /:id
// ============================================================

// Editar
router.get('/:id/edit', checkPermission('edit_sale'), saleController.edit);

// Actualizar
router.put('/:id', checkPermission('edit_sale'), saleController.update);

// Eliminar
router.delete('/:id', checkPermission('delete_sale'), saleController.destroy);

// ============================================================
// 4️⃣ DETALLE (SIEMPRE AL FINAL)
// ⚠️ Atrapa cualquier :id
// ============================================================

router.get('/:id', checkPermission('view_sales'), saleController.show);

module.exports = router;