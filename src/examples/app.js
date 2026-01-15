/*
  Copyright(c) 2018 Uber Technologies, Inc.

  Licensed under the Apache License, Version 2.0 (the "License");
  you may not use this file except in compliance with the License.
  You may obtain a copy of the License at

          http://www.apache.org/licenses/LICENSE-2.0

  Unless required by applicable law or agreed to in writing, software
  distributed under the License is distributed on an "AS IS" BASIS,
  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  See the License for the specific language governing permissions and
  limitations under the License.
*/

import * as React from 'react';
import { createRoot } from 'react-dom/client';

import Bwdl from './bwdl';
import BwdlEditable from './bwdl-editable';
import Graph from './graph';
import MultipleGraphs from './multiple-graphs';

import './app.scss';

const getPathFromHash = () => {
  if (typeof window === 'undefined') {
    return '/';
  }

  const hash = window.location.hash || '#/';
  const path = hash.replace(/^#/, '');

  return path.startsWith('/') ? path : `/${path}`;
};

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { path: getPathFromHash() };
  }

  componentDidMount() {
    window.addEventListener('hashchange', this.handleHashChange);
    this.handleHashChange();
  }

  componentWillUnmount() {
    window.removeEventListener('hashchange', this.handleHashChange);
  }

  handleHashChange = () => {
    const path = getPathFromHash();

    if (path === '/bwld') {
      window.location.hash = '#/bwdl';

      return;
    }

    this.setState({ path });
  };

  render() {
    const { path } = this.state;
    let ActiveComponent = Graph;

    if (path === '/bwdl') {
      ActiveComponent = Bwdl;
    } else if (path === '/bwdl-editable') {
      ActiveComponent = BwdlEditable;
    } else if (path === '/multiple') {
      ActiveComponent = MultipleGraphs;
    }

    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <header className="app-header">
          <nav>
            <ul>
              <li>
                <a href="#/" className={path === '/' ? 'active' : ''}>
                  Home
                </a>
              </li>
              <li>
                <a href="#/bwdl" className={path === '/bwdl' ? 'active' : ''}>
                  Transformer Example
                </a>
              </li>
              <li>
                <a
                  href="#/multiple"
                  className={path === '/multiple' ? 'active' : ''}
                >
                  Multiple Graphs
                </a>
              </li>
            </ul>
          </nav>
        </header>

        <ActiveComponent />
      </div>
    );
  }
}

if (typeof window !== 'undefined') {
  window.onload = () => {
    createRoot(document.getElementById('content')).render(<App />);
  };
}
