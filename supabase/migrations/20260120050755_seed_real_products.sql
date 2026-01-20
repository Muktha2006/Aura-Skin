BEGIN;

INSERT INTO products (brand, name, category, price, description, rating, image_url, skin_types, skin_tones, concerns)
VALUES
-- Skincare
('The Ordinary', 'Niacinamide 10% + Zinc 1%', 'Face Serum', 6.00, 'A high-strength vitamin and mineral blemish formula.', 4.7, 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400', '{oily, combination}', '{fair, medium, tan, deep}', '{acne, pores}'),
('Neutrogena', 'Hydro Boost Water Gel', 'Moisturizer', 19.99, 'A unique water gel formula that absorbs quickly and keeps skin hydrated.', 4.8, 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400', '{dry, oily, combination}', '{fair, medium, tan, deep}', '{dryness}'),
('Cetaphil', 'Gentle Skin Cleanser', 'Face Wash', 14.50, 'A mild, non-irritating formulation that soothes skin as it cleans.', 4.9, 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400', '{sensitive, dry}', '{fair, medium, tan, deep}', '{redness, sensitivity}'),
('Minimalist', 'SPF 50 Sunscreen', 'Sunscreen', 12.00, 'A broad-spectrum sunscreen with multi-vitamins.', 4.6, 'https://images.unsplash.com/photo-1556228443-72249c42d1b3?auto=format&fit=crop&q=80&w=400', '{oily, combination, dry}', '{fair, medium, tan, deep}', '{aging, dark spots}'),
('La Roche-Posay', 'Effaclar Duo(+)', 'Face Serum', 22.00, 'Dual action acne treatment that reduces the number and severity of acne blemishes.', 4.7, 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=400', '{oily, sensitive}', '{fair, medium, tan, deep}', '{acne}'),

-- Makeup
('MAC', 'Studio Fix Fluid SPF 15', 'Foundation', 39.00, 'A modern foundation that combines a natural matte finish and medium-to-full buildable coverage.', 4.8, 'https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&q=80&w=400', '{oily, combination}', '{fair, medium, tan, deep}', '{pores}'),
('Maybelline', 'Fit Me Matte + Poreless', 'Foundation', 8.99, 'Ideal for normal to oily skin, this exclusive formula features micro-powders to control shine.', 4.5, 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=400', '{oily, combination}', '{fair, medium, tan, deep}', '{pores}'),
('Fenty Beauty', 'Pro Filt''r Soft Matte Longwear Foundation', 'Foundation', 40.00, 'A soft matte, longwear foundation with buildable, medium to full coverage.', 4.9, 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400', '{oily, combination}', '{fair, medium, tan, deep}', '{pores}'),
('L''Oréal', 'Infallible Fresh Wear 24HR', 'Foundation', 15.99, 'A breathable, long-wear foundation that provides medium-to-full buildable coverage.', 4.7, 'https://images.unsplash.com/photo-1596462502278-27bfad450516?auto=format&fit=crop&q=80&w=400', '{dry, combination}', '{fair, medium, tan, deep}', '{dryness}'),
('Lakmé', 'Absolute Blur Perfect Primer', 'Primer', 10.00, 'The Lakmé Absolute Blur Perfect Makeup Primer is the perfect start for a flawless, professional makeup finish.', 4.4, 'https://images.unsplash.com/photo-1617000537013-8993a7f47703?auto=format&fit=crop&q=80&w=400', '{oily, combination}', '{fair, medium, tan, deep}', '{pores}'),
('Nivea', 'Soft Light Moisturizer', 'Body Lotion', 7.50, 'An intensive moisturizing cream for everyday use.', 4.6, 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=400', '{dry, combination}', '{fair, medium, tan, deep}', '{dryness}');

COMMIT;