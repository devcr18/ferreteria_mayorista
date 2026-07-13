-- Datos iniciales para Ferreteria Mayorista Pro
-- Password de usuarios demo: useruser / bussinessbussiness / adminadmin segun el perfil base.

INSERT INTO roles (id, name) VALUES (1, 'ROLE_ADMIN');
INSERT INTO roles (id, name) VALUES (2, 'ROLE_BUSSINESS');
INSERT INTO roles (id, name) VALUES (3, 'ROLE_USER');

-- Usuarios demo
INSERT INTO users (id, username, password, email, enabled) VALUES (1, 'cliente_mayorista', '$2a$10$cQFJ5txH69G7VyI5Xt53KOg5CrTKAygXcyux35Y3gL7P5is/ju84S', 'compras@constructora-norte.com', true);
INSERT INTO users (id, username, password, email, enabled) VALUES (2, 'proveedor_ferrepro', '$2a$10$Ihwc5i0chA7M.a3Om2kZ7u5nOa4qV74Dq8F9xJOozio23Aw6haIGC', 'ventas@ferrepro-industrial.com', true);
INSERT INTO users (id, username, password, email, enabled) VALUES (3, 'admin_ferreteria', '$2a$10$rIp2a6J.SFMJWgwCkrf2jOc32vqkGUI03uPt0tvqih2Y8UnpJilEy', 'admin@ferreteriamayorista.local', true);
INSERT INTO users (id, username, password, email, enabled) VALUES (4, 'suministros_atlas', '$2a$10$pT5wkM1tki2BIdmKFKo.Ou1pT3toL9UhUxRd3uwMa.OAcZmOSdRbW', 'catalogo@suministrosatlas.com', true);
INSERT INTO users (id, username, password, email, enabled) VALUES (5, 'herrajes_central', '$2a$10$pT5wkM1tki2BIdmKFKo.Ou1pT3toL9UhUxRd3uwMa.OAcZmOSdRbW', 'pedidos@herrajescentral.com', true);
INSERT INTO users (id, username, password, email, enabled) VALUES (6, 'obra_sur', '$2a$10$pT5wkM1tki2BIdmKFKo.Ou1pT3toL9UhUxRd3uwMa.OAcZmOSdRbW', 'compras@obrasur.com', true);
INSERT INTO users (id, username, password, email, enabled) VALUES (7, 'instalaciones_delta', '$2a$10$pT5wkM1tki2BIdmKFKo.Ou1pT3toL9UhUxRd3uwMa.OAcZmOSdRbW', 'almacen@instalacionesdelta.com', true);
INSERT INTO users (id, username, password, email, enabled) VALUES (8, 'cliente_bloqueado', '$2a$10$pT5wkM1tki2BIdmKFKo.Ou1pT3toL9UhUxRd3uwMa.OAcZmOSdRbW', 'bloqueado@demo.com', false);

INSERT INTO users_roles (user_id, role_id) VALUES (1, 3);
INSERT INTO users_roles (user_id, role_id) VALUES (2, 3);
INSERT INTO users_roles (user_id, role_id) VALUES (2, 2);
INSERT INTO users_roles (user_id, role_id) VALUES (3, 3);
INSERT INTO users_roles (user_id, role_id) VALUES (3, 2);
INSERT INTO users_roles (user_id, role_id) VALUES (3, 1);
INSERT INTO users_roles (user_id, role_id) VALUES (4, 3);
INSERT INTO users_roles (user_id, role_id) VALUES (4, 2);
INSERT INTO users_roles (user_id, role_id) VALUES (5, 3);
INSERT INTO users_roles (user_id, role_id) VALUES (5, 2);
INSERT INTO users_roles (user_id, role_id) VALUES (6, 3);
INSERT INTO users_roles (user_id, role_id) VALUES (7, 3);
INSERT INTO users_roles (user_id, role_id) VALUES (8, 3);

-- Categorías de ferretería mayorista
INSERT INTO categories (id, name) VALUES (1, 'Herramientas manuales');
INSERT INTO categories (id, name) VALUES (2, 'Herramientas eléctricas');
INSERT INTO categories (id, name) VALUES (3, 'Materiales de construcción');
INSERT INTO categories (id, name) VALUES (4, 'Tornillería y fijaciones');
INSERT INTO categories (id, name) VALUES (5, 'Electricidad');
INSERT INTO categories (id, name) VALUES (6, 'Plomería');
INSERT INTO categories (id, name) VALUES (7, 'Pinturas y acabados');
INSERT INTO categories (id, name) VALUES (8, 'Seguridad industrial');
INSERT INTO categories (id, name) VALUES (9, 'Adhesivos y selladores');
INSERT INTO categories (id, name) VALUES (10, 'Maquinaria y obra');
INSERT INTO categories (id, name) VALUES (11, 'Jardinería profesional');
INSERT INTO categories (id, name) VALUES (12, 'Consumibles para taller');

-- Etiquetas comerciales
INSERT INTO labels (id, name) VALUES (1, 'Compra por pallet');
INSERT INTO labels (id, name) VALUES (2, 'Descuento por volumen');
INSERT INTO labels (id, name) VALUES (3, 'Alta rotación');
INSERT INTO labels (id, name) VALUES (4, 'Uso profesional');
INSERT INTO labels (id, name) VALUES (5, 'Stock permanente');
INSERT INTO labels (id, name) VALUES (6, 'Entrega 24/48h');
INSERT INTO labels (id, name) VALUES (7, 'Línea industrial');
INSERT INTO labels (id, name) VALUES (8, 'Obra gruesa');
INSERT INTO labels (id, name) VALUES (9, 'Caja cerrada');
INSERT INTO labels (id, name) VALUES (10, 'Precio proveedor');

-- Productos mayoristas
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (1, 'Martillo de uña 16 oz - caja x24', 'Martillo profesional con mango bimaterial. Presentación mayorista por caja de 24 unidades.', '/uploads/herramientas.svg', 48, 480, 6.75, false, 2);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (2, 'Juego de destornilladores 8 piezas - pack x12', 'Set mixto plano y estrella para ferreterías, instaladores y cuadrillas.', '/uploads/herramientas.svg', 36, 360, 11.90, false, 2);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (3, 'Taladro percutor 750W profesional', 'Taladro con percutor, velocidad variable y maletín. Ideal para pedidos de obra.', '/uploads/electricas.svg', 22, 140, 42.50, false, 4);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (4, 'Amoladora angular 115mm 900W', 'Equipo industrial para corte y desbaste. Venta por lote mínimo de 6 unidades.', '/uploads/electricas.svg', 18, 180, 38.75, false, 4);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (5, 'Cemento gris 25 kg - pallet x56 sacos', 'Cemento para obra gruesa en formato pallet, preparado para distribución mayorista.', '/uploads/construccion.svg', 112, 1120, 5.95, false, 5);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (6, 'Mortero seco M7.5 25 kg - pallet x48', 'Mortero industrial para albañilería, reformas y constructoras.', '/uploads/construccion.svg', 96, 960, 4.80, false, 5);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (7, 'Tornillo drywall 3.5x25 - caja 1000 uds', 'Tornillería fosfatada para placa de yeso laminado. Caja cerrada.', '/uploads/tornilleria.svg', 420, 6000, 8.40, false, 2);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (8, 'Taco nylon universal 8mm - bolsa 500 uds', 'Fijación universal para instaladores, mantenimiento y obra ligera.', '/uploads/tornilleria.svg', 300, 5000, 12.30, false, 2);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (9, 'Cable eléctrico H07V-K 2.5mm - rollo 100m', 'Cable flexible homologado para instalaciones eléctricas profesionales.', '/uploads/electricidad.svg', 75, 900, 34.90, false, 4);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (10, 'Interruptor magnetotérmico 16A - caja x12', 'Protección eléctrica modular para cuadros residenciales e industriales.', '/uploads/electricidad.svg', 48, 720, 7.95, false, 4);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (11, 'Tubo PVC presión 25mm - paquete x50', 'Tubo para conducción de agua en instalaciones de plomería profesional.', '/uploads/plomeria.svg', 150, 1500, 2.15, false, 5);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (12, 'Codo PVC 90 grados 25mm - bolsa x100', 'Accesorio hidráulico para instaladores. Venta por bolsa cerrada.', '/uploads/plomeria.svg', 260, 4000, 0.42, false, 5);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (13, 'Pintura plástica blanca 15L - lote x12', 'Pintura interior/exterior de alta cubrición para obras y comunidades.', '/uploads/pinturas.svg', 84, 720, 24.60, false, 2);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (14, 'Esmalte sintético negro 4L - caja x6', 'Acabado protector para metal y madera. Línea profesional.', '/uploads/pinturas.svg', 42, 420, 18.20, false, 2);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (15, 'Guante nitrilo anticorte nivel 5 - pack x60', 'EPI industrial para almacén, corte, montaje y manipulación.', '/uploads/seguridad.svg', 180, 2400, 3.35, false, 4);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (16, 'Casco seguridad obra blanco - caja x20', 'Casco homologado para obra, industria y mantenimiento.', '/uploads/seguridad.svg', 65, 800, 5.85, false, 4);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (17, 'Silicona neutra transparente - caja x24', 'Sellador profesional para vidrio, aluminio, baños y cocinas.', '/uploads/selladores.svg', 144, 2160, 2.95, false, 5);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (18, 'Adhesivo montaje alta resistencia - caja x12', 'Adhesivo para paneles, rodapiés y fijaciones rápidas en obra.', '/uploads/selladores.svg', 72, 1200, 4.70, false, 5);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (19, 'Disco corte metal 115mm - caja x200', 'Consumible industrial para amoladora. Alta rotación en talleres.', '/uploads/industrial.svg', 600, 8000, 0.62, false, 2);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (20, 'Broca SDS plus 6mm - pack x50', 'Broca para hormigón compatible con martillos perforadores.', '/uploads/industrial.svg', 240, 3000, 1.35, false, 4);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (21, 'Escalera aluminio 6 peldaños - lote x10', 'Escalera ligera para instaladores y mantenimiento profesional.', '/uploads/herramientas.svg', 20, 160, 49.90, false, 5);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (22, 'Carretilla obra reforzada 90L', 'Carretilla con cubeta reforzada para constructoras y almacenes.', '/uploads/construccion.svg', 12, 120, 54.50, false, 5);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (23, 'Manguera jardín profesional 25m - caja x8', 'Manguera reforzada para comunidades, jardinería y mantenimiento.', '/uploads/industrial.svg', 40, 320, 16.95, false, 4);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (24, 'Llave ajustable 10 pulgadas - caja x24', 'Herramienta manual cromada para mostrador y suministro industrial.', '/uploads/herramientas.svg', 96, 960, 7.25, false, 2);
INSERT INTO products (id, name, description, image, sold, quantity, price, is_blocked, user_owner_id) VALUES (25, 'Regleta industrial 6 tomas - lote x30', 'Regleta con protección para talleres, oficinas técnicas y obras.', '/uploads/electricidad.svg', 30, 450, 9.80, true, 4);

-- Relaciones producto-categoria
INSERT INTO product_categories (product_id, category_id) VALUES (1, 1);
INSERT INTO product_categories (product_id, category_id) VALUES (2, 1);
INSERT INTO product_categories (product_id, category_id) VALUES (3, 2);
INSERT INTO product_categories (product_id, category_id) VALUES (4, 2);
INSERT INTO product_categories (product_id, category_id) VALUES (5, 3);
INSERT INTO product_categories (product_id, category_id) VALUES (6, 3);
INSERT INTO product_categories (product_id, category_id) VALUES (7, 4);
INSERT INTO product_categories (product_id, category_id) VALUES (8, 4);
INSERT INTO product_categories (product_id, category_id) VALUES (9, 5);
INSERT INTO product_categories (product_id, category_id) VALUES (10, 5);
INSERT INTO product_categories (product_id, category_id) VALUES (11, 6);
INSERT INTO product_categories (product_id, category_id) VALUES (12, 6);
INSERT INTO product_categories (product_id, category_id) VALUES (13, 7);
INSERT INTO product_categories (product_id, category_id) VALUES (14, 7);
INSERT INTO product_categories (product_id, category_id) VALUES (15, 8);
INSERT INTO product_categories (product_id, category_id) VALUES (16, 8);
INSERT INTO product_categories (product_id, category_id) VALUES (17, 9);
INSERT INTO product_categories (product_id, category_id) VALUES (18, 9);
INSERT INTO product_categories (product_id, category_id) VALUES (19, 12);
INSERT INTO product_categories (product_id, category_id) VALUES (20, 12);
INSERT INTO product_categories (product_id, category_id) VALUES (21, 1);
INSERT INTO product_categories (product_id, category_id) VALUES (22, 10);
INSERT INTO product_categories (product_id, category_id) VALUES (23, 11);
INSERT INTO product_categories (product_id, category_id) VALUES (24, 1);
INSERT INTO product_categories (product_id, category_id) VALUES (25, 5);

-- Relaciones producto-etiqueta
INSERT INTO product_labels (product_id, label_id) VALUES (1, 2);
INSERT INTO product_labels (product_id, label_id) VALUES (1, 9);
INSERT INTO product_labels (product_id, label_id) VALUES (2, 3);
INSERT INTO product_labels (product_id, label_id) VALUES (3, 4);
INSERT INTO product_labels (product_id, label_id) VALUES (3, 7);
INSERT INTO product_labels (product_id, label_id) VALUES (4, 4);
INSERT INTO product_labels (product_id, label_id) VALUES (5, 1);
INSERT INTO product_labels (product_id, label_id) VALUES (5, 8);
INSERT INTO product_labels (product_id, label_id) VALUES (6, 1);
INSERT INTO product_labels (product_id, label_id) VALUES (7, 9);
INSERT INTO product_labels (product_id, label_id) VALUES (8, 9);
INSERT INTO product_labels (product_id, label_id) VALUES (9, 5);
INSERT INTO product_labels (product_id, label_id) VALUES (10, 6);
INSERT INTO product_labels (product_id, label_id) VALUES (11, 5);
INSERT INTO product_labels (product_id, label_id) VALUES (12, 9);
INSERT INTO product_labels (product_id, label_id) VALUES (13, 2);
INSERT INTO product_labels (product_id, label_id) VALUES (14, 10);
INSERT INTO product_labels (product_id, label_id) VALUES (15, 7);
INSERT INTO product_labels (product_id, label_id) VALUES (16, 7);
INSERT INTO product_labels (product_id, label_id) VALUES (17, 6);
INSERT INTO product_labels (product_id, label_id) VALUES (18, 4);
INSERT INTO product_labels (product_id, label_id) VALUES (19, 3);
INSERT INTO product_labels (product_id, label_id) VALUES (20, 3);
INSERT INTO product_labels (product_id, label_id) VALUES (21, 4);
INSERT INTO product_labels (product_id, label_id) VALUES (22, 8);
INSERT INTO product_labels (product_id, label_id) VALUES (23, 4);
INSERT INTO product_labels (product_id, label_id) VALUES (24, 10);
INSERT INTO product_labels (product_id, label_id) VALUES (25, 7);
