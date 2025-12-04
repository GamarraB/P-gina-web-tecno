
-- Tabla de categorías de productos
CREATE TABLE categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    image_url TEXT,
    slug VARCHAR(100) UNIQUE NOT NULL,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de productos
CREATE TABLE products (
    id BIGSERIAL PRIMARY KEY,
    category_id BIGINT NOT NULL,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) UNIQUE NOT NULL,
    short_description TEXT,
    full_description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    original_price DECIMAL(10, 2),
    discount_percentage INTEGER DEFAULT 0,
    stock_quantity INTEGER DEFAULT 0,
    sku VARCHAR(100) UNIQUE,
    brand VARCHAR(100),
    model VARCHAR(100),
    is_featured BOOLEAN DEFAULT false,
    is_new BOOLEAN DEFAULT false,
    is_on_sale BOOLEAN DEFAULT false,
    main_image_url TEXT,
    rating DECIMAL(3, 2) DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de imágenes de productos
CREATE TABLE product_images (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL,
    image_url TEXT NOT NULL,
    alt_text VARCHAR(200),
    display_order INTEGER DEFAULT 0,
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de especificaciones técnicas
CREATE TABLE product_specifications (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL,
    spec_name VARCHAR(100) NOT NULL,
    spec_value TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de productos destacados (para hero section y promociones)
CREATE TABLE featured_products (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    subtitle TEXT,
    description TEXT,
    banner_image_url TEXT,
    cta_text VARCHAR(100) DEFAULT 'Ver más',
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    start_date TIMESTAMP WITH TIME ZONE,
    end_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de perfiles de usuario
CREATE TABLE user_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    postal_code VARCHAR(20),
    dni VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de carrito de compras
CREATE TABLE cart_items (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_id)
);

-- Tabla de órdenes
CREATE TABLE orders (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
    subtotal DECIMAL(10, 2) NOT NULL,
    tax DECIMAL(10, 2) DEFAULT 0,
    shipping_cost DECIMAL(10, 2) DEFAULT 0,
    total DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50),
    payment_status VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
    shipping_address TEXT,
    shipping_city VARCHAR(100),
    shipping_postal_code VARCHAR(20),
    customer_notes TEXT,
    admin_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de detalles de órdenes
CREATE TABLE order_items (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    product_name VARCHAR(200) NOT NULL,
    product_sku VARCHAR(100),
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de cotizaciones de reparación
CREATE TABLE repair_quotes (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    quote_number VARCHAR(50) UNIQUE NOT NULL,
    device_type VARCHAR(100) NOT NULL,
    brand VARCHAR(100),
    model VARCHAR(100),
    issue_description TEXT NOT NULL,
    customer_name VARCHAR(200) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(200),
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'quoted', 'approved', 'in_progress', 'completed', 'cancelled')),
    estimated_cost DECIMAL(10, 2),
    estimated_days INTEGER,
    admin_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de métodos de pago
CREATE TABLE payment_methods (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('yape', 'plin', 'bank_transfer', 'cash', 'card')),
    account_number VARCHAR(100),
    account_holder VARCHAR(200),
    bank_name VARCHAR(100),
    qr_code_url TEXT,
    instructions TEXT,
    is_active BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de información de contacto
CREATE TABLE contact_info (
    id BIGSERIAL PRIMARY KEY,
    store_name VARCHAR(200) NOT NULL,
    phone VARCHAR(20),
    whatsapp VARCHAR(20),
    email VARCHAR(200),
    address TEXT,
    city VARCHAR(100),
    postal_code VARCHAR(20),
    business_hours TEXT,
    facebook_url TEXT,
    instagram_url TEXT,
    twitter_url TEXT,
    google_maps_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_is_featured ON products(is_featured);
CREATE INDEX idx_products_is_on_sale ON products(is_on_sale);
CREATE INDEX idx_product_images_product_id ON product_images(product_id);
CREATE INDEX idx_product_specifications_product_id ON product_specifications(product_id);
CREATE INDEX idx_featured_products_product_id ON featured_products(product_id);
CREATE INDEX idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX idx_cart_items_user_id ON cart_items(user_id);
CREATE INDEX idx_cart_items_product_id ON cart_items(product_id);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_order_number ON orders(order_number);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_repair_quotes_user_id ON repair_quotes(user_id);
CREATE INDEX idx_repair_quotes_quote_number ON repair_quotes(quote_number);

-- Habilitar Row Level Security para tablas de usuario
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE repair_quotes ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para user_profiles
CREATE POLICY user_profiles_select_policy ON user_profiles
    FOR SELECT USING (user_id = uid());

CREATE POLICY user_profiles_insert_policy ON user_profiles
    FOR INSERT WITH CHECK (user_id = uid());

CREATE POLICY user_profiles_update_policy ON user_profiles
    FOR UPDATE USING (user_id = uid()) WITH CHECK (user_id = uid());

CREATE POLICY user_profiles_delete_policy ON user_profiles
    FOR DELETE USING (user_id = uid());

-- Políticas RLS para cart_items
CREATE POLICY cart_items_select_policy ON cart_items
    FOR SELECT USING (user_id = uid());

CREATE POLICY cart_items_insert_policy ON cart_items
    FOR INSERT WITH CHECK (user_id = uid());

CREATE POLICY cart_items_update_policy ON cart_items
    FOR UPDATE USING (user_id = uid()) WITH CHECK (user_id = uid());

CREATE POLICY cart_items_delete_policy ON cart_items
    FOR DELETE USING (user_id = uid());

-- Políticas RLS para orders
CREATE POLICY orders_select_policy ON orders
    FOR SELECT USING (user_id = uid());

CREATE POLICY orders_insert_policy ON orders
    FOR INSERT WITH CHECK (user_id = uid());

CREATE POLICY orders_update_policy ON orders
    FOR UPDATE USING (user_id = uid()) WITH CHECK (user_id = uid());

-- Políticas RLS para order_items
CREATE POLICY order_items_select_policy ON order_items
    FOR SELECT USING (
        EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = uid())
    );

CREATE POLICY order_items_insert_policy ON order_items
    FOR INSERT WITH CHECK (
        EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = uid())
    );

-- Políticas RLS para repair_quotes
CREATE POLICY repair_quotes_select_policy ON repair_quotes
    FOR SELECT USING (user_id = uid());

CREATE POLICY repair_quotes_insert_policy ON repair_quotes
    FOR INSERT WITH CHECK (user_id = uid());

CREATE POLICY repair_quotes_update_policy ON repair_quotes
    FOR UPDATE USING (user_id = uid()) WITH CHECK (user_id = uid());

-- Insertar perfil por defecto para el administrador
INSERT INTO user_profiles (user_id) VALUES (1);

-- Insertar categorías de ejemplo
INSERT INTO categories (name, description, slug, image_url, display_order) VALUES
('Laptops', 'Computadoras portátiles de última generación', 'laptops', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800', 1),
('Smartphones', 'Teléfonos inteligentes y accesorios', 'smartphones', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', 2),
('Tablets', 'Tablets y dispositivos móviles', 'tablets', 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800', 3),
('Accesorios', 'Cables, cargadores y más', 'accesorios', 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800', 4),
('Audio', 'Audífonos y parlantes', 'audio', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', 5),
('Gaming', 'Equipos y accesorios gaming', 'gaming', 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800', 6),
('Smartwatches', 'Relojes inteligentes', 'smartwatches', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800', 7),
('Componentes', 'Componentes de PC', 'componentes', 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800', 8);

-- Insertar productos de ejemplo
INSERT INTO products (category_id, name, slug, short_description, full_description, price, original_price, discount_percentage, stock_quantity, sku, brand, model, is_featured, is_new, is_on_sale, main_image_url, rating) VALUES
(1, 'Laptop Dell XPS 15', 'laptop-dell-xps-15', 'Potente laptop para profesionales', 'Laptop de alto rendimiento con procesador Intel Core i7, 16GB RAM, SSD 512GB, pantalla 15.6" 4K', 5499.00, 6499.00, 15, 10, 'DELL-XPS15-001', 'Dell', 'XPS 15', true, true, true, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800', 4.8),
(1, 'MacBook Pro 14"', 'macbook-pro-14', 'La mejor laptop para creativos', 'MacBook Pro con chip M3 Pro, 18GB RAM, SSD 512GB, pantalla Liquid Retina XDR', 8999.00, 9999.00, 10, 5, 'APPLE-MBP14-001', 'Apple', 'MacBook Pro 14"', true, true, true, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 4.9),
(2, 'iPhone 15 Pro Max', 'iphone-15-pro-max', 'El smartphone más avanzado', 'iPhone 15 Pro Max con chip A17 Pro, cámara de 48MP, pantalla Super Retina XDR de 6.7"', 5999.00, 6499.00, 8, 15, 'APPLE-IP15PM-001', 'Apple', 'iPhone 15 Pro Max', true, true, true, 'https://images.unsplash.com/photo-1592286927505-b0501e6f0c87?w=800', 4.9),
(2, 'Samsung Galaxy S24 Ultra', 'samsung-galaxy-s24-ultra', 'Innovación sin límites', 'Galaxy S24 Ultra con S Pen, cámara de 200MP, pantalla Dynamic AMOLED 2X de 6.8"', 5499.00, 5999.00, 8, 12, 'SAMSUNG-S24U-001', 'Samsung', 'Galaxy S24 Ultra', true, true, true, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800', 4.8),
(4, 'Cable USB-C Carga Rápida 100W', 'cable-usbc-100w', 'Carga ultra rápida para tus dispositivos', 'Cable USB-C a USB-C de 2 metros con tecnología de carga rápida de 100W, compatible con laptops, tablets y smartphones. Construcción trenzada de nylon para mayor durabilidad.', 89.90, 129.90, 31, 50, 'CABLE-USBC-100W', 'TechPro', 'FastCharge 100W', true, true, true, 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800', 4.7),
(4, 'Cargador GaN 65W', 'cargador-gan-65w', 'Cargador compacto de alta potencia', 'Cargador de pared con tecnología GaN, 3 puertos (2 USB-C + 1 USB-A), carga rápida de 65W', 149.90, 199.90, 25, 30, 'CHARGER-GAN-65W', 'TechPro', 'GaN Charger 65W', false, true, true, 'https://images.unsplash.com/photo-1591290619762-c588f0e0e3f9?w=800', 4.6),
(5, 'AirPods Pro 2da Gen', 'airpods-pro-2', 'Audio premium con cancelación de ruido', 'AirPods Pro con cancelación activa de ruido, audio espacial, resistencia al agua IPX4', 1099.00, 1299.00, 15, 20, 'APPLE-APP2-001', 'Apple', 'AirPods Pro 2', true, false, true, 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=800', 4.8),
(5, 'Sony WH-1000XM5', 'sony-wh1000xm5', 'Los mejores audífonos con cancelación de ruido', 'Audífonos over-ear con cancelación de ruido líder en la industria, 30 horas de batería', 1499.00, 1699.00, 12, 15, 'SONY-WH1000XM5-001', 'Sony', 'WH-1000XM5', true, false, true, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800', 4.9),
(3, 'iPad Air 11"', 'ipad-air-11', 'Potencia y portabilidad', 'iPad Air con chip M2, pantalla Liquid Retina de 11", compatible con Apple Pencil Pro', 2999.00, 3299.00, 9, 18, 'APPLE-IPAD-AIR11', 'Apple', 'iPad Air 11"', false, true, true, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800', 4.7),
(7, 'Apple Watch Series 9', 'apple-watch-s9', 'Tu compañero de salud y fitness', 'Apple Watch Series 9 con pantalla siempre activa, sensor de temperatura, GPS', 1899.00, 2099.00, 10, 25, 'APPLE-AWS9-001', 'Apple', 'Watch Series 9', false, true, true, 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800', 4.8),
(6, 'Teclado Mecánico RGB Gaming', 'teclado-mecanico-rgb', 'Precisión para gamers profesionales', 'Teclado mecánico con switches Cherry MX, iluminación RGB personalizable, reposamuñecas', 449.00, 549.00, 18, 20, 'GAMING-KB-RGB-001', 'Razer', 'BlackWidow V4', false, false, true, 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800', 4.6),
(6, 'Mouse Gaming Inalámbrico', 'mouse-gaming-wireless', 'Rendimiento sin cables', 'Mouse gaming inalámbrico con sensor de 25,600 DPI, 11 botones programables, batería de 70 horas', 299.00, 399.00, 25, 30, 'GAMING-MOUSE-W-001', 'Logitech', 'G502 X Plus', false, false, true, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800', 4.7);

-- Insertar imágenes adicionales para productos
INSERT INTO product_images (product_id, image_url, alt_text, display_order, is_primary) VALUES
(1, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800', 'Dell XPS 15 vista frontal', 1, true),
(1, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800', 'Dell XPS 15 vista lateral', 2, false),
(2, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 'MacBook Pro vista frontal', 1, true),
(3, 'https://images.unsplash.com/photo-1592286927505-b0501e6f0c87?w=800', 'iPhone 15 Pro Max', 1, true),
(4, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800', 'Samsung Galaxy S24 Ultra', 1, true),
(5, 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800', 'Cable USB-C carga rápida', 1, true);

-- Insertar especificaciones técnicas
INSERT INTO product_specifications (product_id, spec_name, spec_value, display_order) VALUES
(1, 'Procesador', 'Intel Core i7-13700H', 1),
(1, 'RAM', '16GB DDR5', 2),
(1, 'Almacenamiento', '512GB SSD NVMe', 3),
(1, 'Pantalla', '15.6" 4K OLED Touch', 4),
(1, 'Tarjeta Gráfica', 'NVIDIA RTX 4050 6GB', 5),
(2, 'Chip', 'Apple M3 Pro', 1),
(2, 'RAM', '18GB Memoria Unificada', 2),
(2, 'Almacenamiento', '512GB SSD', 3),
(2, 'Pantalla', '14.2" Liquid Retina XDR', 4),
(3, 'Chip', 'A17 Pro', 1),
(3, 'Almacenamiento', '256GB', 2),
(3, 'Cámara', '48MP Principal + 12MP Ultra Wide + 12MP Telefoto', 3),
(3, 'Pantalla', '6.7" Super Retina XDR', 4),
(5, 'Longitud', '2 metros', 1),
(5, 'Potencia', '100W carga rápida', 2),
(5, 'Material', 'Nylon trenzado', 3),
(5, 'Compatibilidad', 'USB-C a USB-C universal', 4);

-- Insertar productos destacados para la sección hero
INSERT INTO featured_products (product_id, title, subtitle, description, banner_image_url, display_order, is_active) VALUES
(5, '¡Nuevo! Cable USB-C Carga Ultra Rápida', 'Tecnología de carga de 100W', 'Carga tus dispositivos a velocidad récord con nuestro nuevo cable USB-C. Compatible con laptops, tablets y smartphones. Construcción premium de nylon trenzado para máxima durabilidad.', 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=1200', 1, true),
(1, 'Dell XPS 15 - Potencia Profesional', 'Hasta 15% de descuento', 'La laptop perfecta para profesionales creativos. Procesador Intel Core i7, pantalla 4K OLED y gráficos NVIDIA RTX.', 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1200', 2, true),
(3, 'iPhone 15 Pro Max', 'El smartphone más avanzado', 'Experimenta el poder del chip A17 Pro y la mejor cámara en un smartphone.', 'https://images.unsplash.com/photo-1592286927505-b0501e6f0c87?w=1200', 3, true);

-- Insertar métodos de pago peruanos
INSERT INTO payment_methods (name, type, account_number, account_holder, instructions, is_active, display_order) VALUES
('Yape', 'yape', '987654321', 'TechStore Perú', 'Realiza tu pago por Yape al número 987654321. Envía el comprobante por WhatsApp.', true, 1),
('Plin', 'plin', '987654321', 'TechStore Perú', 'Realiza tu pago por Plin al número 987654321. Envía el comprobante por WhatsApp.', true, 2),
('Transferencia BCP', 'bank_transfer', '19412345678901', 'TechStore Perú SAC', 'Banco de Crédito del Perú - Cuenta Corriente Soles', true, 3),
('Transferencia Interbank', 'bank_transfer', '20012345678901', 'TechStore Perú SAC', 'Interbank - Cuenta Corriente Soles', true, 4),
('Efectivo en Tienda', 'cash', NULL, NULL, 'Paga en efectivo al recoger tu pedido en nuestra tienda física.', true, 5);

-- Insertar información de contacto
INSERT INTO contact_info (store_name, phone, whatsapp, email, address, city, postal_code, business_hours, facebook_url, instagram_url) VALUES
('TechStore Perú', '01-1234567', '987654321', 'ventas@techstore.pe', 'Av. Javier Prado Este 4200, San Borja', 'Lima', '15036', 'Lunes a Viernes: 9:00 AM - 8:00 PM, Sábados: 10:00 AM - 6:00 PM', 'https://facebook.com/techstoreperu', 'https://instagram.com/techstoreperu');
