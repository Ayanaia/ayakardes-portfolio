// import { useEffect, useState } from 'react'
// import Footer from '../components/Footer'
// import Header from '../components/Header'

// const titleStyle = {
//   fontFamily: "'Borel', cursive",
//   fontWeight: 400,
//   fontStyle: 'normal',
//   color: '#b06a8f',
//   fontSize: '2.5rem',
// }

// function AboutPage() {
//   const [showSection, setShowSection] = useState(false)

//   useEffect(() => {
//     setShowSection(true)
//   }, [])

//   return (
//     <>
//       <Header />
//       <main className="about-main">
//         <section id="about-section" className={showSection ? 'show' : ''}>
//           <img src="/images/me.JPG" alt="Aya Kardes" className="about-img" />
//           <div>
//             <h2 style={titleStyle}>Hi! I'm Aya Kardes</h2>
//             <p className="about-description">
//               I’m a passionate individual who loves blending creativity with technology. Growing up in
//               diverse places like Malaysia, China, the UAE, and now Belgium has enriched my understanding
//               of different cultures and sparked my love for history.
//             </p>
//             <p className="about-description">
//               My interests span photography, web and mobile development, game development, and UI/UX
//               design. I enjoy bringing ideas to life through creative projects, whether it's capturing
//               moments through the lens or crafting immersive digital experiences. When I'm not working,
//               you'll find me lost in a fantasy novel, playing video games or exploring various art forms.
//               I'm always eager to learn and explore new interests and hobbies that enrich my life.
//             </p>
//             <a href="mailto:ayakardes@gmail.com" className="contact-button">
//               Contact Me
//             </a>
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </>
//   )
// }

// export default AboutPage
