# Contexto del Proyecto: Dermavida

Este archivo sirve como memoria persistente para que el agente de IA mantenga el contexto entre sesiones.

## Descripción General de la Aplicación
**Dermavida** es un sitio web clínico dermatológico premium enfocado en estética, dermatología clínica y tricología.

## Decisiones Clave de Diseño y Contenido
- **Identidad de Marca**: El proyecto utiliza un tema sofisticado "Café y Oro".
- **Logotipo**: Alojado en `https://lh3.googleusercontent.com/d/1pqRaB6_FskBVDOvBKka2ktKbMenOWCBu`.
- **Sección Hero**:
    - **Fondo**: Utiliza un video de fondo (`https://docs.google.com/uc?export=download&id=1xOEigo3js7umv30sAat0FFBzeFQMjgcl`).
    - **Respaldo/Poster**: Una imagen clínica específica (`https://lh3.googleusercontent.com/d/1IHU-n6wBww5eM-Cui5YfQ0PZpvMgpLUO`).
- **Sección de Expertos**:
    - Uno de los especialistas principales es el **Dr. Valentín Rojas** (anteriormente Valentina).
    - La lógica de reserva ajusta dinámicamente los artículos (el/la) basándose en el prefijo del nombre.
- **Etiquetas SEO/Meta**: Las imágenes de OpenGraph y Twitter están configuradas con la imagen de respaldo principal del hero de la marca para vistas previas de enlaces consistentes en plataformas como WhatsApp.

## Reglas de Desarrollo
- **Nomenclatura**: Referirse siempre al especialista como **Dr. Valentín Rojas**.
- **Medios**: Preferir los formatos de enlace directo de Google Drive `lh3` o `docs.google.com/uc` para los activos, asegurando que se carguen correctamente en la vista previa y producción.
- **Estilo**: Mantener la paleta de Tailwind establecida (beige-warm, cafe, gold-primary).
