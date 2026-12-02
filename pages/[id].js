import Layout from '../components/layout';
import { getAllIds, getData } from '../lib/data';
import Head from 'next/head';
import utilStyles from '../styles/utils.module.scss';

export async function getStaticProps({ params }) {
  const postData = await getData(params.id);
  return {
    props: {
      postData,
    },
  };
}

export async function getStaticPaths() {
  const paths = await getAllIds();
  return {
    paths,
    fallback: false,
  };
}

export default function Post({ postData }) {
  return (
    <Layout>
      <Head>
        <title>{postData.title}</title>
      </Head>
      <article>
        <h2 className={utilStyles.headingXl}>{postData.title}</h2>
        {postData.logo ? (
          <p>
            <img
              src={postData.logo}
              alt={`${postData.title} logo`}
              style={{ maxWidth: '160px', height: 'auto' }}
            />
          </p>
        ) : null}
        <p className={utilStyles.lightText}>
          {postData.version} · {postData.language} · {postData.license}
        </p>
        <p>{postData.description}</p>
        {postData.homepage_url ? (
          <p>
            <a href={postData.homepage_url} target="_blank" rel="noreferrer">
              {postData.homepage_url}
            </a>
          </p>
        ) : null}
      </article>
    </Layout>
  );
}
