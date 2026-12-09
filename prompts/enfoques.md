# Enfoques para platicar antes de cada prompt

Lista de lo que hay que decidir en cada pantalla, en el orden en que conviene platicarlo. Sale de lo aprendido en la Portada: si cada enfoque se cierra una sola vez, el prompt llega completo y no hacen falta rondas de ida y vuelta.

**Cómo se usa:**

1. Al empezar una pantalla, se recorren los enfoques en orden, uno por uno. Los que no aplican se marcan como «no aplica» y se sigue.
2. Cada decisión queda escrita en el prompt de la pantalla (tabla de decisiones de Santiago).
3. Con todo platicado, se escribe el prompt.
4. **Una sola revisión de ambigüedades al final, texto por texto**: cada texto que se ve en pantalla tiene origen, estilo, estado y comportamiento definidos. No se revisa por temas.
5. Lo que quede menor se resuelve al implementar y se corrige en la siguiente versión si hace falta («el pixel se regenera, no se parcha», AGENTS §3).

---

## Primero: qué dice la pantalla

1. **Trabajo de la pantalla.** ¿Qué paso del recorrido resuelve? ¿Qué tiene que sentir y entender el papá al salir? ¿Cuál es la única acción principal?
2. **Referencias.** ¿Qué patrón se toma (streaming, uxcel, Crack the Code u otra) y qué se descarta, y por qué?
3. **Estructura.** ¿Qué bloques lleva y en qué orden? ¿Qué composición propia tiene cada uno, para que no parezca plantilla ni abra con etiquetas genéricas?
4. **Copy.** De cada texto:
   - Origen: PRD letra por letra, `docs/` resumido, o propuesta.
   - Promesa concreta, operación narrativa: no nombrar trámites, medios de pago, canales ni formatos que pueden cambiar.
   - Límite de palabras por renglón, frases de contraste, nombres de secciones.
5. **Datos y estados.** ¿De dónde sale cada número? ¿Qué estados de PRD 6.2 y casos de borde tiene? ¿Qué se ve con 0 lugares, sin grupos o con error?

## Después: cómo se ve

6. **Tipografía y color.** ¿Qué texto es narrativa, cuál es apoyo y cuál es dato? ¿Qué color significa qué (AGENTS §5)?
7. **Responsive.** ¿Qué pasa con cada bloque en 375, 768 y 1440?
8. **Movimiento.** ¿Qué se mueve, qué nunca se mueve, qué se ve sin soporte o con movimiento reducido?
9. **Accesibilidad.** Recorrido con teclado, foco en los Dialog, nombres accesibles, contraste.

## Al final: lo técnico

10. **Archivos.** ¿Qué componentes nacen? Sólo con dos consumidores o si necesitan el navegador. ¿Qué es cliente y qué es servidor?
11. **Lo que aún no tiene destino.** Se pinta con `"#"`, visible, nunca oculto.
12. **Desviaciones del PRD.** Se registran en el prompt y se actualiza el PRD.
13. **Seguridad.** Datos de menores y bancarios: ni en logs, ni en URLs, ni en mensajes de error (AGENTS §12).
14. **Criterios y checks.** Qué se verifica y cómo. El resultado se registra en la sección final del mismo prompt.
