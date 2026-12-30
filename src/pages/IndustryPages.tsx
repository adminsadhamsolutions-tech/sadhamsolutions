import { Navigate, useParams } from 'react-router-dom';
import { PageShell, Cards } from '../components/PageShell';
import { industries } from '../data/industries';
import { useSeo } from '../hooks/useSeo';

export const IndustriesPage = () => {
  useSeo('Software by Industry | Sadham Solutions', 'Websites and software for factories, clinics, schools and shops.', '/industries');
  return (
    <PageShell title="Solutions by" gold="Industry" intro="Choose your type of business to see what usually helps.">
      <Cards items={industries.map((i) => ({ title: i.name, text: i.intro, to: `/industries/${i.slug}` }))} />
    </PageShell>
  );
};

const View = ({ i }: { i: (typeof industries)[number] }) => {
  useSeo(`Website and Software for ${i.name} | Sadham Solutions`, i.intro, `/industries/${i.slug}`);
  return (
    <PageShell title="Website & Software for" gold={i.name} intro={i.intro}>
      <Cards items={i.needs} />
    </PageShell>
  );
};

export const IndustryPage = () => {
  const { slug } = useParams();
  const i = industries.find((x) => x.slug === slug);
  return i ? <View key={i.slug} i={i} /> : <Navigate to="/industries" replace />;
};
