const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");


const app = express();


app.use(cors());

app.use(express.json());



const conexao = mysql.createPool({

    host:"localhost",

    user:"root",

    password:"3869",

    database:"cadastro_produtos",

    waitForConnections:true,

    connectionLimit:10

});



conexao.query(
    "SELECT 1",
    (erro)=>{

        if(erro){

            console.log("Erro banco:",erro);

        }else{

            console.log("Banco conectado!");

        }

    }
);





app.get("/produtos",(req,res)=>{


    conexao.query(

        "SELECT * FROM produtos",

        (erro,resultados)=>{


            if(erro){

                return res.status(500).json(erro);

            }


            res.json(resultados);


        }

    );


});







app.post("/produtos",(req,res)=>{


    const {

        nome,

        categoria,

        preco,

        quantidade


    } = req.body;




    if(!nome || !categoria || !preco || !quantidade){

        return res.status(400).json({

            mensagem:"Preencha todos os campos"

        });

    }




    const sql = `

        INSERT INTO produtos

        (nome,categoria,preco,quantidade)

        VALUES (?,?,?,?)

    `;




    conexao.query(

        sql,

        [

            nome,

            categoria,

            preco,

            quantidade

        ],


        (erro,result)=>{


            if(erro){

                return res.status(500).json(erro);

            }



            res.json({

                id:result.insertId,

                nome,

                categoria,

                preco,

                quantidade

            });



        }

    );


});







app.delete("/produtos/:id",(req,res)=>{


    const {id}=req.params;



    conexao.query(

        "DELETE FROM produtos WHERE id=?",

        [id],


        (erro)=>{


            if(erro){

                return res.status(500).json(erro);

            }


            res.json({

                mensagem:"Produto excluído"

            });


        }

    );


});







app.listen(3001,()=>{


    console.log("Servidor rodando na porta 3001");


});