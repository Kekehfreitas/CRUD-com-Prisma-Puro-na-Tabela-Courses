const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');

const adapter = new PrismaBetterSqlite3({
    url: "prisma/dev.db"
});

const prisma = new PrismaClient({
    adapter
});

async function main() {

    const curso = await prisma.courses.create({
        data: {
            nome: "Node.js",
            carga: 40
        }
    });

    console.log(curso);

}

main()
.finally(async () => {
    await prisma.$disconnect();
});