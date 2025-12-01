import React from 'react'
import '../App.css'
import AddTodo from '../components/AddTodo'
import Todo from '../components/Todo'
import { Provider } from 'react-redux'
import { store } from '../Stores/Store/js'
function ReduxToolKit() {
  return (
    <>
    <Provider>
        <AddTodo/>
        <Todo/>
    </Provider>
    </>
  )
}

export default ReduxToolKit
