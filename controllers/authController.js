export default class AuthController {
	static Login(req, res) {
		res.render("pages/login", {
			showNavbar: false,
			pageCSS: "/css/login.css"
		});
	}

	static Register(req, res) {
		res.render("pages/signup", {
			showNavbar: false,
			pageCSS: "/css/signup.css"
		});
	}
}