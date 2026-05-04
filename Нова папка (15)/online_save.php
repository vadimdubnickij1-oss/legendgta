<?php
if(isset($_POST['online'])){
    file_put_contents("online.txt", $_POST['online']);
}
?>