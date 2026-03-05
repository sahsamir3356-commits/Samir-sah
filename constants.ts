import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Items' },
  { id: 'vegetables', name: 'Vegetables' },
  { id: 'fruits', name: 'Fruits' },
  { id: 'grains', name: 'Grains' },
  { id: 'dairy', name: 'Dairy' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Organic Potato',
    category: 'vegetables',
    price: 40,
    unit: 'kg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFpvPx3d_HxeOnZOwgT_FCzZT3lj3tOVZmVEMX_DLFh0QW8kDbvCJiVYFpnswXYXyncdJ_wpUYlB51FenGdDS6abhC-Bmk7rv0rq2kNubORRc7mB05o5Y1h3pwtfFcxuj_CobzaXoAybD_VzZ2H1-mLIbg5gxb0F7qkndebS9J2w5hTLbiF2NhswjV7IpgX76WhQTdBZZUFpuDGHlf9YDy9ANmtTUFuMDrTSwxIhjKlW4sPU38NObh3ao54N8sKcwKHYsTEfcZ1v0j',
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Fresh Farm Milk',
    category: 'dairy',
    price: 62,
    unit: 'L',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTf-bBgDyHBrTZRwKdULyvTO-iG9LAtcVlATdcz_lszH4DvFgtcgDu_ct2l3bOHRUlWzxXXP9mIB_LFBWX_xsB04E8l4Qvr7brAmoKNCH29uwaRO8UvK_k5yd6KLSPm_kkEsCtrlASSvSUqeCqQih6mNJSf9nyIz1H1BqDzOrHR5oS2hME0xTzb9ctus2fbWm3KQNFY-4h_nWb9MoC41AWcb7aOqAVWuLrBxXObc2hD35RJCTPzEMLbQT2B_7Xlb__2-kHYfgjR2HW',
  },
  {
    id: '3',
    name: 'Sweet Watermelon',
    category: 'fruits',
    price: 35,
    unit: 'kg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjFDCWGiG7_z-4tWm2Z2a-6Y_TBfb96O-Sc1nm4wIDc98mdwFNKyXzFDB_DyM6atEoYKe_uVmexA6y3OMf_e71W4P4bOoPDPZvSEqSnAxnw2FyLxCCFqA4q8vnkb1mbRpSfY3o_x16vsNKMZ8ObZvgpKCzkDYe0r-7acvQPlJnqPOEesWwvG4_UZkemb6RaPJPToAg7rG4ha5_Mgu5CDErmWtuTHrRWgw6wyP3vxiq_xPZQNFeUQ-4fdXSsYpTc2f_rm0Nfm3i0b-_',
  },
  {
    id: '4',
    name: 'Basmati Rice',
    category: 'grains',
    price: 110,
    unit: 'kg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjexV8SnOW3cpYlKS98KMIl3uXQyCQHXiTwu_NnCNIdhmJ3RlNpfoaoDfDTqMTUuJhICO4KuRqIXf1IP2m5K8ojYGSHOWsUHVSkzjpr5gUFUptYZ1n8TgZqIkTqKt3Y74SBt6qVCPGsi6SBKvetwSOW5ccTanAdFR_z2hQdkM62m0XCC-MtUHoXpzh0tOKItU8Xl4vI-o7TEjJPdexUgoN3Bh6zEpXxVuqps_j4iXPMs_O3JlXwJcyAsHmVqFtllQkD8rCGdiOYrIl',
  },
];

export const QR_CODE_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMe0W5xSjZ-rRcvJTTNolPR1r7V24vMshA0gadp0xcgEzvZFYJewRZyu5NgEkIPWRtwVMj-nNJP4dJdmDoErPaY2GIQsBaGHKOjnfnf_gGkZRM84s49doG5KNrJyQBe3T91d4c5ExDXhrvIdpIhLkXv8xorw9jd2bXHc3JEsM5Ik8pMXiP7KXuiU6yiYWjZI1vlMYtaI3n0_EjyU7_Ls_-3Sacy9kc7B_uZbaZLOfZWjUV9oKyujgN_87ZSaHMl6XhJdU2h2YbCN6g';
