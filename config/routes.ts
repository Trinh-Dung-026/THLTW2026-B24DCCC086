// import component from "@/locales/en-US/component";
// import path from "path";

import component from "@/locales/en-US/component";
import path from "path";

// import component from "@/locales/en-US/component";
// import Icon from "@ant-design/icons";

export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: ' Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: ' About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: ' RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list', 
		name: ' TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/quanlysanpham',
		name: ' QuanLySanPham',
		icon: 'shopping',
		component: './QuanLySanPham',
	},
	{
		path: '/bai1',
		name: ' Bai1',
		icon: 'RobotOutlined',
		component: './Bai1',
	},
	{
		path: '/bai2',
		name: ' Bai2',
		icon: 'CalendarOutlined',
		component: './Bai2',
	},
	{
		path: 'oantuti',
		name: ' Game Oan Tu Ti',
		icon: 'RedditOutlined',
		component: './OanTuTi',
	},
	{
		path: 'nganhangcauhoi',
		name: ' Ngan Hang Cau Hoi',
		icon: 'BankOutlined',
		component: './NganHangCauHoi',
	},
	{
		path: 'spa',
		name: ' Quan Ly Lich Hen',
		icon: 'ShopOutlined',
		component: './QuanLyLichHen'
	},
	{
		path: 'quanlyvanbang',
		name: ' Quan Ly Van Bang',
		icon: 'SolutionOutlined',
		component: './QuanLyVanBang'
	},
	{
		path: 'quanlyclb',
		name: ' Quan Ly CLB',
		icon: 'ContactsOutlined',
		component: './QuanLyCLB'
	},
	{
		path: 'kehoachdulich',
		name: ' Ke Hoach Du Lich',
		icon: 'CalendarOutlined',
		component: './KeHoachDuLich'
	},
	{
		path: 'quanlyphonghoc',
		name: ' Quan Ly Phong Hoc',
		icon: 'HddOutlined',
		component: './QuanLyPhongHoc',
	},
	{
        path: '/quanlyblog',
        name: ' Quan Ly Blog',
        icon: 'ReadOutlined',
        component: './BlogApp', 
    },
	{
		path: '/fitness-app',
		name: ' Fitness App',
		icon: 'HeartOutlined',
		component: './FitnessApp',
	},
	{
		path: '/task-app',
		name: ' Task App',
		icon: 'FundOutlined',
		component: './TaskApp'
	},
	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
