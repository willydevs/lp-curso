import { Container } from '../components/ui/Section';

export function Footer() {
    return (
        <footer className="py-12 border-t border-white/5 bg-black">
            <Container className="text-center">
                <p className="text-gray-500 text-sm mb-4">
                    © {new Date().getFullYear()} Base da Emulação Retrô. Todos os direitos reservados.
                </p>
                <div className="flex justify-center gap-6 text-xs text-gray-600">
                    <a href="#" className="hover:text-gray-400">Termos de Uso</a>
                    <a href="#" className="hover:text-gray-400">Política de Privacidade</a>
                    <a href="#" className="hover:text-gray-400">Suporte</a>
                </div>
                <p className="mt-8 text-[10px] text-gray-700 max-w-2xl mx-auto">
                    Aviso Legal: Base da Emulação Retrô é um curso educacional sobre organização e configuração de software.
                    Não somos afiliados a nenhuma empresa de jogos mencionada. Todas as marcas pertencem aos seus respectivos donos.
                    Não distribuímos, vendemos ou incentivamos o download de material protegido por direitos autorais.
                </p>
            </Container>
        </footer>
    );
}
