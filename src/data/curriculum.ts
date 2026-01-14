export type Lesson = {
    id: string;
    title: string;
    duration?: string;
    preview?: boolean;
};

export type Module = {
    id: string;
    title: string;
    lessons: Lesson[];
};

export const curriculum: Module[] = [
    {
        id: "module-01",
        title: "Módulo 01 - Base da Emulação Retrô",
        lessons: [
            { id: "01", title: "Introdução e download dos arquivos necessários" },
            { id: "02", title: "Preparação do ambiente (Extração)" },
            { id: "03", title: "Retroarch Configurações básicas" },
            { id: "04", title: "EmulationStation na prática" },
            { id: "05", title: "Cota Diária de procura de mídias" },
            { id: "06", title: "Cadastro no Screen Scraper" },
            { id: "07", title: "Cadastro de credenciais Screen Scraper no ES" },
            { id: "08", title: "Adicionando mais emuladores e jogos – Mega Drive" },
            { id: "09", title: "Adicionando mais emuladores e jogos – PlayStation" },
            { id: "10", title: "Organizando os jogos do PlayStation" },
            { id: "11", title: "Organizando os jogos do Playstation (pt2)" },
            { id: "12", title: "Organizando os jogos do Playstation (pt3)" },
            { id: "13", title: "Adicionando mais emuladores e jogos – PlayStation 2" },
            { id: "14", title: "Adicionando mais emuladores e jogos - Dreamcast" },
            { id: "15", title: "Adicionando mais emuladores e jogos NEOGEO" },
            { id: "16", title: "Configuração de atalhos e controles" },
            { id: "17", title: "Alterando Splash" },
            { id: "18", title: "Gerando .svg pelo photoshop" },
            { id: "19", title: "Adicionando emulador e jogos do Gamecube" },
        ],
    },
    {
        id: "bonus-emulators",
        title: "Bônus - Outros emuladores",
        lessons: [
            { id: "20", title: "Configuração do emulador Nintendo Switch" },
            { id: "21", title: "Configuração do controle Switch" },
            { id: "22", title: "Configuração do emulador do PS3" },
            { id: "23", title: "Compatibilidade dos jogos do PS3" },
            { id: "24", title: "Configuração do Emulador do PS4" },
            { id: "25", title: "Configuração do emulador Xbox clássico" },
            { id: "26", title: "Adicionando Steam no ES-DE" },
            { id: "27", title: "Adicionando jogos de PC (PS4, PS5, XBOX ONE/S)" },
        ],
    },
    {
        id: "bonus-sources",
        title: "Bônus - Principais fontes de jogos (libera em 7 dias)",
        lessons: [
            { id: "b1", title: "PS1, PS2, PS3 e PSP" },
            { id: "b2", title: "PSVITA" },
            { id: "b3", title: "XBOX CLASSIC" },
            { id: "b4", title: "XBOX 360" },
            { id: "b5", title: "Nintendo Switch" },
        ],
    },
];
