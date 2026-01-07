import type { Config } from "./types";

export const config = {
	// Internacionalização
	i18n: {
		// Se a internacionalização deve estar habilitada (se desabilitada, você ainda precisa definir o locale que deseja usar abaixo e defini-lo como o locale padrão)
		enabled: true,
		// Define todos os locales aqui que devem estar disponíveis no app
		// Você precisa definir um label que é exibido no seletor de idioma e uma moeda que deve ser usada para preços com este locale
		locales: {
			en: {
				currency: "USD",
				label: "English",
			},
			de: {
				currency: "USD",
				label: "Deutsch",
			},
		},
		// O locale padrão é usado se nenhum locale for fornecido
		defaultLocale: "en",
		// A moeda padrão é usada para preços se nenhuma moeda for fornecida
		defaultCurrency: "USD",
		// O nome do cookie que é usado para determinar o locale
		localeCookieName: "NEXT_LOCALE",
	},
	// Organizações
	organizations: {
		// Se as organizações estão habilitadas em geral
		enable: false,
		// Se a cobrança para organizações deve estar habilitada (abaixo você pode habilitar para usuários)
		enableBilling: false,
		// Se a organização deve estar oculta do usuário (use isso para aplicações multi-tenant)
		hideOrganization: true,
		// Os usuários devem ser capazes de criar novas organizações? Caso contrário, apenas usuários admin podem criá-las
		enableUsersToCreateOrganizations: false,
		// Se os usuários devem ser obrigados a estar em uma organização. Isso redirecionará os usuários para a página de organização após o login
		requireOrganization: false,
		// Define slugs de organizações proibidos. Certifique-se de adicionar todos os caminhos que você define como rota após /app/... para evitar problemas de roteamento
		forbiddenOrganizationSlugs: [
			"new-organization",
			"admin",
			"settings",
			"ai-demo",
		],
	},
	// Usuários
	users: {
		// Se a cobrança deve estar habilitada para usuários (acima você pode habilitar para organizações)
		enableBilling: true,
		// Se você deseja que o usuário passe por um formulário de onboarding após o cadastro (pode ser definido no OnboardingForm.tsx)
		enableOnboarding: false,
	},
	// Autenticação
	auth: {
		// Se os usuários devem ser capazes de criar contas (caso contrário, usuários só podem ser criados por admins)
		enableSignup: true,
		// Se os usuários devem ser capazes de fazer login com um magic link
		enableMagicLink: false,
		// Se os usuários devem ser capazes de fazer login com um provedor social
		enableSocialLogin: false,
		// Se os usuários devem ser capazes de fazer login com uma passkey
		enablePasskeys: true,
		// Se os usuários devem ser capazes de fazer login com senha
		enablePasswordLogin: true,
		// para onde os usuários devem ser redirecionados após o login
		redirectAfterSignIn: "/app",
		// para onde os usuários devem ser redirecionados após logout
		redirectAfterLogout: "/",
		// por quanto tempo uma sessão deve ser válida
		sessionCookieMaxAge: 60 * 60 * 24 * 30,
	},
	// E-mails
	mails: {
		// o endereço remetente dos e-mails
		from: "hello@your-domain.com",
	},
	// Frontend
	ui: {
		// os temas que devem estar disponíveis no app
		enabledThemes: ["light", "dark"],
		// o tema padrão
		defaultTheme: "light",
		// a parte saas da aplicação
		saas: {
			// se a parte saas deve estar habilitada (caso contrário, todas as rotas serão redirecionadas para a página de marketing)
			enabled: true,
			// se o layout de sidebar deve ser usado
			useSidebarLayout: true,
		},
		// a parte de marketing da aplicação
		marketing: {
			// se os recursos de marketing devem estar habilitados (caso contrário, todas as rotas serão redirecionadas para a parte saas)
			enabled: true,
		},
	},
	// Armazenamento
	storage: {
		// define o nome dos buckets para os diferentes tipos de arquivos
		bucketNames: {
			avatars: process.env.NEXT_PUBLIC_AVATARS_BUCKET_NAME ?? "avatars",
		},
	},
	contactForm: {
		// se o formulário de contato deve estar habilitado
		enabled: true,
		// o e-mail para o qual as mensagens do formulário de contato devem ser enviadas
		to: "hello@your-domain.com",
		// o assunto do e-mail
		subject: "Contact form message",
	},
	// Pagamentos
	payments: {
		// define os produtos que devem estar disponíveis no checkout
		plans: {
			// O plano gratuito é tratado de forma diferente. Ele será automaticamente atribuído se o usuário não tiver outro plano.
			free: {
				isFree: true,
			},
			pro: {
				recommended: true,
				prices: [
					{
						type: "recurring",
						productId: "price_1M9kHDFkmmuOs718blksnsHJ",
						interval: "month",
						amount: 29,
						currency: "USD",
						seatBased: true,
						trialPeriodDays: 7,
					},
					{
						type: "recurring",
						productId: "price_1M9kHqFkmmuOs718XRvjZ8l1",
						interval: "year",
						amount: 290,
						currency: "USD",
						seatBased: true,
						trialPeriodDays: 7,
					},
				],
			},
			enterprise: {
				isEnterprise: true,
			},
			// lifetime: {
			// 	prices: [
			// 		{
			// 			type: "one-time",
			// 			productId: "price_1PHjoxFkmmuOs718Orzx98rv",
			// 			amount: 799,
			// 			currency: "USD",
			// 		},
			// 	],
			// },
		},
	},
} as const satisfies Config;

export type { Config };
