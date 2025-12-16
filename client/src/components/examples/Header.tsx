import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header 
      onBookNow={() => console.log('Book now clicked')} 
      onAdminClick={() => console.log('Admin clicked')}
      isAdmin={true}
    />
  );
}
