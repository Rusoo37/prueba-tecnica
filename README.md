# Challenge plataforma tradespark


### Inciso 1

Lo que realicé en el primer inciso fue implementar el sistema de comentarios de cada post. Antes que nada, leí el proyecto, vi de qué se trataba, qué arquitecturas tenía y demás.
Primero que nada, aproveché la estructura Comment con content y created_at; además, agregué post como clave foránea para poder saber a qué posteo pertenece. Segundo, modifiqué el serializer para convertir de JSON a Django y viceversa. Luego, en views.py agregué una función para hacer el GET o POST de comentarios. Al tocar la base de datos, tuve que hacer los comandos: 

    python3 manage.py makemigrations
    python3 manage.py migrate

para que la BD esté actualizada.
Y, finalizando, en la parte del frontend hice el getComment y postComment, que lo manda al back.

### Inciso 2

Ya comprendido el proyecto, en la parte del backend modifiqué apenas el models.py, agregando categorías al BlogPost. También agregué una vista en views.py para tener las categorías y una URL para obtenerlas.
Desde el frontend, agregué la interfaz de categorías, el getCategorias, y la carga de categorías al crear un posteo o al estar editando, respetando el CSS que genera un estilo de tags.
Las tres categorías las agregué vía consola:

    python3 manage.py shell

y luego:

    from blog.models import Category
    Category.objects.create(name="Tecnología")
    Category.objects.create(name="Programación")
    Category.objects.create(name="Angular")
    exit()

### Inciso 3

Y, por último, desde el backend hice el filtrado por título o contenido. Del lado de la lógica, saqué el filtrado y el getPost lo pasa al back con el término a buscar si es que se está filtrando.
Lo mismo con el frontend: el loadPosts solo trae los posteos ya filtrados desde el back, y el filterPosts solo llama a loadPosts nuevos, retirándose de la edición y colapsando todos los ítems.

## Conclusión

Este trabajo me ayudó a familiarizarme con el ORM, que es una tecnología vista teóricamente en la facultad, pero sin práctica, y que hace que la parte del backend sea más fácil para el desarrollo, aunque perdiendo el refinamiento de queries complejas.
Por otro lado, hablando del frontend, comprendí la tecnología Angular, que se me hizo llevadera de aprender y entender con los temas provistos. Desde mi lado, estoy muy contento por lo que conseguí: llevar adelante la mejora de un proyecto básico en tan solo unos días, comprendiendo los temas abordados.