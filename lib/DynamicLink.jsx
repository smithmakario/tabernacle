import { useRouter } from 'next/router';

function DynamicLink({ children, href, id }) {
  const router = useRouter();
  const style = {
    marginRight: 10,
    color: router.asPath === `${href}/${id}` ? 'red' : 'black',
  };

  const handleClick = (e) => {
    e.preventDefault();
    router.push(href);
  };

  return (
    <a href={href} onClick={handleClick} style={style}>
      {children}
    </a>
  );
}

export default DynamicLink;
