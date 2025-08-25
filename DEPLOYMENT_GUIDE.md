# 🚀 Guía de Publicación - LeoSoft Website

## ✅ Estado Actual
- ✅ Sitio web completamente funcional
- ✅ Formulario de contacto operativo con Formspree
- ✅ Build de producción generado
- ✅ Git inicializado y commit realizado
- ✅ Listo para deployment

## 🌐 OPCIÓN 1: Netlify (RECOMENDADO)

### Método A: Drag & Drop (Más Fácil)
1. **Ve a** [netlify.com](https://netlify.com)
2. **Crea una cuenta** gratis
3. **Arrastra la carpeta `dist`** a la zona de "Deploy"
4. **¡Listo!** Tu sitio estará online en segundos

### Método B: GitHub + Netlify (Más Profesional)
1. **Sube tu código a GitHub:**
   - Ve a [github.com](https://github.com)
   - Crea un nuevo repositorio llamado "leosoft-website"
   - Copia los comandos que te da GitHub:
   ```bash
   git remote add origin https://github.com/TU_USUARIO/leosoft-website.git
   git branch -M main
   git push -u origin main
   ```

2. **Conecta Netlify con GitHub:**
   - En Netlify: "New site from Git"
   - Selecciona tu repositorio
   - Build command: `npm run build`
   - Publish directory: `dist`
   - ¡Deploy!

## 🌐 OPCIÓN 2: Vercel

1. **Ve a** [vercel.com](https://vercel.com)
2. **Conecta con GitHub** (necesitas subir el código primero)
3. **Importa tu repositorio**
4. **Deploy automático**

## 🌐 OPCIÓN 3: GitHub Pages

1. **Sube tu código a GitHub** (como en Netlify Método B)
2. **Ve a Settings** de tu repositorio
3. **Pages** → Source: "GitHub Actions"
4. **Crea archivo** `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [ main ]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - uses: actions/setup-node@v2
      with:
        node-version: '18'
    - run: npm install
    - run: npm run build
    - uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: \${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

## 🔧 Configuración Adicional

### Para Netlify - Archivo `_redirects`
Crea en la carpeta `public`:
```
/*    /index.html   200
```

### Para dominios personalizados
- **Netlify**: Settings → Domain management
- **Vercel**: Settings → Domains  
- **GitHub Pages**: Settings → Pages → Custom domain

## 📊 Rendimiento Esperado

Tu sitio tendrá:
- ✅ **Carga súper rápida** (< 2 segundos)
- ✅ **SEO optimizado**
- ✅ **Mobile responsive**
- ✅ **HTTPS automático**
- ✅ **CDN global**

## 💰 Costos

- **Netlify**: Gratis (100GB bandwidth/mes)
- **Vercel**: Gratis (100GB bandwidth/mes)
- **GitHub Pages**: Gratis (1GB storage)

## 🎯 Recomendación Final

**USA NETLIFY** porque:
1. Es el más fácil de configurar
2. Tiene excelente soporte para React
3. Deploy automático desde GitHub
4. Dominio personalizado gratis
5. Formularios funcionan perfectamente

## 📞 URLs Finales

Una vez publicado tendrás:
- **Netlify**: `https://tu-sitio.netlify.app`
- **Vercel**: `https://tu-sitio.vercel.app`
- **GitHub Pages**: `https://tu-usuario.github.io/leosoft-website`

## 🚀 Próximos Pasos

1. **Elige tu plataforma** (recomiendo Netlify)
2. **Sigue los pasos** de la opción elegida
3. **Comparte tu URL** con clientes potenciales
4. **Revisa regularmente** tu dashboard de Formspree

¡Tu sitio profesional estará online en menos de 10 minutos! 🎉
