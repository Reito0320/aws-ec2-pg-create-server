# EC2でデーターベースサーバーを作成する

EC2内にpgを使ったデータベースサーバーを作成できたら、疎通するためのappサーバーとして、このプログラムをお使いください。

## setup

```Bash
cp .env.example .env
```

データベースサーバーを作成した際に設定した情報を.envに記載してください。

関連パッケージのinstall

```Bash
npm i
```

scriptを実行して、アプリケーションサーバーを立ち上げてください。

```Bash
npm start
```

## terminal / client toolで通信する

terminalを開いて、curlコマンドで疎通を測ります。

```Bash
curl http://localhost:3000/api/users
```

これで無事にデータが返却されたら、疎通完了です。
お疲れ様でした。
