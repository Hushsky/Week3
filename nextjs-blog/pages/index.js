import Head from 'next/head'; // Import Next.js helper to modify the document <head>
import Layout, { siteTitle } from '../components/layout'; // Import shared page layout and exported site title
import utilStyles from '../styles/utils.module.css'; // Import scoped utility CSS classes
 
export default function Home() { // Define and export the Home page component
  return ( // Begin returning the UI for this page
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi, my name is Hoang Cao. I am a <strong>Vietnamese </strong>who is wanting to become a <strong>Full-Stack-Developer</strong>.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  ); // End of returned UI
} // End of Home component