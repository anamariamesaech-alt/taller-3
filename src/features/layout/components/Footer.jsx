import React from "react";

export const Footer = () => {

const estilos = {

footer:{
background:"#000",
color:"white",
padding:"40px",
marginTop:"60px"
},

footerGrid:{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
gap:"30px",
textAlign:"left"
},

footerTitulo:{
fontSize:"20px",
marginBottom:"15px"
},

footerTexto:{
fontSize:"14px",
lineHeight:"1.6"
},

copy:{
marginTop:"30px",
textAlign:"center",
fontSize:"14px",
borderTop:"1px solid #333",
paddingTop:"15px"
}

}

return (

<footer style={estilos.footer}>

<div style={estilos.footerGrid}>

<div>
<h3 style={estilos.footerTitulo}>Dulce Delicia</h3>
<p style={estilos.footerTexto}>
Repostería artesanal con ingredientes frescos y sabores irresistibles para cada ocasión.
</p>
</div>

<div>
<h3 style={estilos.footerTitulo}>Categorías</h3>
<p style={estilos.footerTexto}>Pasteles</p>
<p style={estilos.footerTexto}>Cupcakes</p>
<p style={estilos.footerTexto}>Postres</p>
</div>

<div>
<h3 style={estilos.footerTitulo}>Ayuda</h3>
<p style={estilos.footerTexto}>Pedidos</p>
<p style={estilos.footerTexto}>Envíos</p>
<p style={estilos.footerTexto}>Soporte</p>
</div>

<div>
<h3 style={estilos.footerTitulo}>Contacto</h3>
<p style={estilos.footerTexto}>Email: dulcedelicia@gmail.com</p>
<p style={estilos.footerTexto}>Tel: +57 300000000</p>
</div>

</div>

<div style={estilos.copy}>
© 2026 Dulce Delicia - Todos los derechos reservados
</div>

</footer>

)
}

export default Footer;