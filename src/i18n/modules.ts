const modules: Record<string, string> = {
  users: 'Usuarios', profiles: 'Perfiles', branches: 'Sucursales', tenants: 'Empresas',
  permissions: 'Permisos', roles: 'Roles', menus: 'Menús', customers: 'Clientes',
  products: 'Productos', categories: 'Categorías', currencies: 'Monedas',
  'exchange-rates': 'Tasas de cambio', salesperson: 'Vendedores', ubicaciones: 'Ubicaciones',
  reports: 'Reportes', nomina: 'Nómina', prueba: 'Documentos fiscales', security: 'Seguridad',
  audit: 'Auditoría', activity: 'Actividad', orders: 'Pedidos', orders_payment_condition: 'Condiciones de pago de pedidos',
  admin: 'Administración', quotes: 'Cotizaciones', stock: 'Inventario', warehouses: 'Almacenes',
  invoices: 'Facturas', payments: 'Pagos', 'payment-receivers': 'Receptores de pago',
  price_lists: 'Listas de precios', tax_rates: 'Tasas de impuesto', payment_terms: 'Condiciones de pago',
  zones: 'Zonas', purchasing: 'Compras', documents: 'Documentos', transports: 'Transportistas',
  attendance: 'Asistencia', surveys: 'Encuestas', prospects: 'Prospectos', notifications: 'Notificaciones',
  'notifications.manage': 'Gestión de notificaciones', 'currencies:manage': 'Gestión de monedas'
}
export function moduleLabel(value: string, t: (text: string) => string): string {
  return modules[value.trim().toLowerCase()] ? t(modules[value.trim().toLowerCase()]) : value
}
