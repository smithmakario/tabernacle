import { useRouter } from 'next/router';

function ActiveLink({ children, href }) {
  const router = useRouter();

  const handleClick = (e) => {
    e.preventDefault();
    router.push(href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`${
        router.asPath == href ? 'tw-bg-pink-500 tw-text-green-500' : ''
      }`}
    >
      {children}
    </a>
  );
}

export default ActiveLink;
