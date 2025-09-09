import Head from 'next/head'; // Import Next.js component to modify the document <head>
import Link from 'next/link'; // Import Next.js client-side navigation component
import Layout from '../../components/layout'; // Import shared page layout component
 
export default function FirstPost() { // Define and export the FirstPost page component
  return ( // Begin returning the UI for this page
    <Layout>
      <Head>
        <title>First Post</title>
      </Head>
      <h1>First Post</h1>
      <h2>
        <Link href="/">← Back to home</Link>
      </h2>
    </Layout>
  ); // End of returned UI
} // End of FirstPost component