# 🍎 Clone iPhone GSAP - AirPods Pro Page

Un clon de la página web de Apple AirPods Pro utilizando animaciones avanzadas con GSAP (GreenSock Animation Platform).

## 📋 Descripción del Proyecto

Este proyecto es una recreación de la página oficial de Apple AirPods Pro, enfocándose en replicar las animaciones fluidas y el diseño minimalista característico de Apple. El objetivo es demostrar el poder de GSAP para crear experiencias web interactivas y profesionales.

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica del contenido
- **CSS3**: Estilos modernos con flexbox y efectos visuales
- **JavaScript (ES6+)**: Lógica de interacción y control de animaciones
- **GSAP (GreenSock)**: Librería principal para animaciones
  - ScrollTrigger: Animaciones basadas en scroll
  - SplitText: Animaciones de texto palabra por palabra

## ✨ Características Implementadas

### 🎬 Animaciones Principales

- **Animación de secuencia de imágenes**: 65 frames de AirPods Pro que se animan con el scroll
- **Transiciones de header**: Header principal que se oculta y es reemplazado por un header secundario
- **Animaciones de texto**: Efectos de entrada palabra por palabra usando SplitText
- **Scroll-triggered animations**: Elementos que se animan basándose en la posición del scroll

### 🎨 Diseño Visual

- **Header estilo Apple**: Navegación translúcida con efecto blur
- **Layout responsivo**: Adaptable a diferentes tamaños de pantalla
- **Tipografía SF Pro**: Fuente oficial de Apple para mantener la consistencia
- **Colores y espaciados**: Siguiendo las guías de diseño de Apple

### 🖱️ Interactividad

- **Scroll suave**: Animaciones sincronizadas con el desplazamiento del usuario
- **Hover effects**: Efectos sutiles en elementos de navegación
- **Carga progresiva**: Sistema de carga de imágenes optimizado

## 📁 Estructura del Proyecto

```
clone-iphone-gsap/
│
├── index.html          # Estructura HTML principal
├── style.css           # Estilos CSS con diseño Apple-like
├── index.js            # Lógica JavaScript y animaciones GSAP
├── img/                # Carpeta para recursos de imagen
└── README.md           # Documentación del proyecto
```

## 🚀 Instalación y Uso

1. **Clona el repositorio**:

   ```bash
   git clone https://github.com/Emjey25/clone-iphone-gsap-.git
   cd clone-iphone-gsap-
   ```

2. **Abre el proyecto**:

   - Simplemente abre `index.html` en tu navegador
   - O usa un servidor local como Live Server en VS Code

3. **¡Disfruta las animaciones!**:
   - Haz scroll para ver las animaciones de secuencia
   - Observa cómo el header cambia dinámicamente

## 📚 Dependencias CDN

El proyecto utiliza las siguientes librerías de GSAP via CDN:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/TextPlugin.min.js"></script>
```

## 🎯 Funcionalidades Técnicas

### Animación de Secuencia de Imágenes

```javascript
// Carga 65 frames de AirPods Pro desde el servidor de Apple
const images = Array.from({ length: TOTAL_FRAMES }, (_, index) => {
  const img = new Image();
  img.src = createURL(index);
  return img;
});
```

### ScrollTrigger Avanzado

```javascript
// Animación sincronizada con scroll
gsap.to(airpods, {
  frame: TOTAL_FRAMES - 1,
  ease: "none",
  snap: "frame",
  scrollTrigger: {
    scrub: 0.5,
  },
  onUpdate: render,
});
```

### Header Dinámico

```javascript
// Cambio de header basado en dirección del scroll
ScrollTrigger.create({
  start: "top -50",
  onUpdate: (self) => {
    // Lógica para mostrar/ocultar headers
  },
});
```

## 🎨 Aspectos de Diseño

- **Paleta de colores**: Negro profundo (#000) con textos blancos (#f5f5f7)
- **Tipografía**: SF Pro Text para mantener la identidad visual de Apple
- **Espaciado**: Seguimiento de las métricas de diseño de Apple
- **Efectos visuales**: Blur, transparencias y transiciones suaves

## 🔧 Personalización

Para modificar el proyecto:

1. **Cambiar imágenes**: Actualiza la función `createURL()` con tus propias imágenes
2. **Ajustar velocidades**: Modifica los valores de `duration` y `ease` en las animaciones
3. **Personalizar header**: Edita los elementos del nav en `index.html`
4. **Colores**: Actualiza las variables de color en `style.css`

## 📈 Optimizaciones Implementadas

- **Carga asíncrona de imágenes**: Las imágenes se cargan en background
- **Animaciones optimizadas**: Uso de `transform` en lugar de propiedades que causan reflow
- **Snap de frames**: Asegura que siempre se muestren frames completos
- **Debounce en scroll**: Optimización de rendimiento en eventos de scroll

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si tienes ideas para mejorar las animaciones o el diseño:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-animacion`)
3. Commit tus cambios (`git commit -m 'Agrega nueva animación'`)
4. Push a la rama (`git push origin feature/nueva-animacion`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es solo para fines educativos y de demostración. Las imágenes y recursos de Apple pertenecen a Apple Inc.

## 🙏 Créditos

- **Apple Inc.**: Diseño original y recursos visuales
- **GSAP (GreenSock)**: Librería de animaciones
- **Fonts**: SF Pro Text de Apple

---

_Hecho con ❤️ y mucho café por [Emjey25](https://github.com/Emjey25)_

**¿Te gustó el proyecto? ¡Dale una ⭐ en GitHub!**
