
export default function authHeader() {
  const user = JSON.parse(localStorage.getItem('userInfo'));
  if (user && user.token) {
    return user.token;
  } else {
    return null;
  }
}
