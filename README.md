# Church Unboxed Repository

**A complete SAAS solution for religious organizations to manage their resources, programs and people.**

![landingPage22](https://user-images.githubusercontent.com/16826624/184107419-10020724-7608-4d9f-81c8-3fba771428f9.png)

## Environment Setup 🔧

This project now uses the Unboxed Laravel API backend. To set up the environment:

1. Copy the example environment file:
   ```bash
   cp env.example .env.local
   ```

2. Update the environment variables in `.env.local`:
   ```bash
   # Base URL for the Unboxed API
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
   
   # Tenant ID for multi-tenancy (required for Unboxed API)
   NEXT_PUBLIC_TENANT_ID=1
   
   # App Environment
   NEXT_PUBLIC_APP_ENV=development
   ```

3. Make sure your Unboxed Laravel API is running on the specified URL
4. Ensure the tenant ID exists in your Unboxed database

## Technologies Used 🛠

- [Next.js](https://nextjs.org/learn/foundations/about-nextjs?utm_source=next-site&utm_medium=homepage-cta&utm_campaign=next-website)
- [Material UI](https://mui.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Animate on Scroll](https://michalsnik.github.io/aos/)
- [Axios](https://axios-http.com/)
- [React Chart-Js](https://react-chartjs-2.js.org/)
- [MomentJS](https://momentjs.com/)
- [React Confetti](https://alampros.github.io/react-confetti/?path=/story/props-demos--knobs)
- [React Icons](https://react-icons.github.io/react-icons)
- [React Use](https://streamich.github.io/react-use/)
- [React Rooks](https://react-hooks.org/docs/useArrayState)
- [Swiper](https://swiperjs.com/demos)
- [SWR](https://swr.vercel.app/)
- [Next SEO](https://www.npmjs.com/package/next-seo)
- [Eslint](https://eslint.org/)

## Project Settings ⚙

- Tailwind CSS config makes use of the `tw-` prefix on all tailwind's utility classes. This is to avoid any potential clash between MUI and Tailwind CSS. You can check out the [docs](https://tailwindcss.com/docs/configuration#prefix) to see how this is done and other configurations that are possible.
- React Context API is implemented in the project in a folder called `lib` in the root folder using a file called `GlobalContext.jsx`. Values generated here can be passed down to any other component in the project, with the use of `useContextData`

Example:

`GlobalContext.jsx`

```js
const [dummyData, setDummyData] = useState(noSchools);

<GlobalContextData.Provider value={{ dummyData }}>
  {children}
</GlobalContextData.Provider>;

export const useContextData = () => useContext(GlobalContextData);
```

`NewComponent.jsx`

```js
import { useContextData } from './lib/GlobalContext';

const { dummyData } = useContext();
```
