import {useState, useEffect} from 'react';
import { DatePicker, Stack, CustomProvider } from 'rsuite';
import { FaCalendar} from 'react-icons/fa';
import ruRU from 'rsuite/locales/ru_RU';
import Container from 'react-bootstrap/Container';
import Select from 'react-select';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Table from 'react-bootstrap/Table';
import Pagination from 'react-bootstrap/Pagination';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {

    const [page, setPage] = useState(1);
    const [searchString, setSearchString] = useState('');

    const [logs, setLogs] = useState({
        count: 0,
        maxPage : 1,
        log : [],
        limit:0,
    })
    
    const [hostnames, setHostnames] = useState([]);
    const [facility, setFacility] = useState([]);
    const [severity, setSeverity] = useState([]);

    const [selectedStart, setSelectedStart] = useState(null)
    const [selectedEnd, setSelectedEnd] = useState(null)
    const [selectedHostname, setSelectedHostname] = useState([])
    const [selectedFacility, setSelectedFacility] = useState([])
    const [selectedSeverity, setSelectedSeverity] = useState([])


    useEffect(() => {
            GetFacility()
            GetSeverity()
            GetHostnames()
        }, []);

    const GetFacility = () =>{
      fetch('http://192.168.10.67/api/v1/facility')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setFacility(data);
      }).catch(error => {
          alert("Ошибка запроса с сервера в функции GetFacility")
      });
    }

    const GetSeverity = () =>{
      fetch('http://192.168.10.67/api/v1/severity')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setSeverity(data);
      }).catch(error => {
          alert("Ошибка запроса с сервера в функции GetSeverity")
      });
    }
  
    const GetHostnames = () =>{
      fetch('http://192.168.10.67/api/v1/hostnames')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setHostnames(data);
      }).catch(error => {
          alert("Ошибка запроса с сервера в функции GetHostnames")
      });
    }

    const GetSearch = (e) => {
    
    var formData = {
    hostnames: selectedHostname.map(item => item.value),
//    clients: selectedIP.map(item => item.value),
    facility: selectedFacility.map(item => item.value),
    severity: selectedSeverity.map(item => item.value),
    searchString: searchString.trim(),
    selectedStart: selectedStart,
    selectedEnd: selectedEnd,
    page: page,
    }


    fetch('http://192.168.10.67/api/v1/search', {
       method: 'POST',
       body: JSON.stringify(formData),
        }).then((res) => {
        return res.json();
      })
      .then((data) => {
        setLogs(data);
      }).catch(error => {
          alert("Ошибка запроса с сервера в функции GetSearch")
      });
    }

    const onChangeStart = (date) => {
        setSelectedStart(date)
    }
    
    const onChangeEnd = (date) => {
        setSelectedEnd(date)
    }

    const handleChangeHostname = (selectedOption) => {
        setSelectedHostname(selectedOption)
    }


    const handleChangeFacility = (selectedOption) => {
        setSelectedFacility(selectedOption)
    }

    const handleChangeSeverity= (selectedOption) => {
        setSelectedSeverity(selectedOption)
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault()
            if (page === 1) {
                GetSearch()
            } else {
                setPage(1)
            }
        }
    }

    const onChangeSearchString = (e) => {
        setSearchString(e.target.value)
    }

    const onClickSearch = () => {
            if (page === 1) {
                GetSearch()
            } else {
                setPage(1)
            }
    }

    useEffect(() =>{
        GetSearch()
    }, [page]);

    useEffect(() =>{
        if (page > logs.maxPage) {
            setPage(logs.maxPage)
        }
    }, [logs]);

    const prevPage = () => {
        setPage((prev) => (prev-1))
    }

    const nextPage = () => {
        setPage((prev) => (prev+1))
    }

    return (

        <>
          
        <div id="App">

        <div style={{marginTop:"25px"}}></div>

        <Container fluid="xxl">
        
        <Row>
            <CustomProvider locale={ruRU}>
            <Col>
              <Stack spacing={10} direction="column" alignItems="flex-start">
                <DatePicker
                placeholder="Время начала логов"
                format="dd MMM yyyy HH:mm:ss"
                caretAs={FaCalendar}
                style={{ width: 220 }}
                onChange={onChangeStart}
                selected={selectedStart}
                />
            </Stack>
            </Col>
            <Col>
              <Stack spacing={10} direction="column" alignItems="flex-start">
                <DatePicker
                placeholder="Время окончания логов"
                format="dd MMM yyyy HH:mm:ss"
                caretAs={FaCalendar}
                style={{ width: 220 }}
                onChange={onChangeEnd}
                selected={selectedEnd}
                />
            </Stack>
            </Col>
            </CustomProvider>
            <Col>
                <Select
                    name="host"
                    placeholder="Hostname источника логов"
                    isMulti
                    options={hostnames}
                    className="basic-multi-select"
                    classNamePrefix="select"
                    onChange={handleChangeHostname}
                    value={selectedHostname}
                />
            </Col>
            <Col>
                <Select
                    name="facility"
                    placeholder="Категория сообщений" 
                    isMulti
                    options={facility}
                    className="basic-multi-select"
                    classNamePrefix="select"
                    onChange={handleChangeFacility}
                    value={selectedFacility}
                />
            </Col>
            <Col>
                <Select
                    name="severity"
                    placeholder="Уровень серьёзности" 
                    isMulti
                    options={severity}
                    className="basic-multi-select"
                    classNamePrefix="select"
                    onChange={handleChangeSeverity}
                    value={selectedSeverity}
                />
            </Col>
        </Row>
        <Row className='mt-3'>
            <Col xs={11}>
                <Form >
                <Form.Group className="mb-3" >
                    <Form.Control type="search" 
                    placeholder="Фильтр по содержимому текста логов. Поиск чувствителен к регистру." value={searchString} 
                    onChange={onChangeSearchString} onKeyDown={(e) => handleKeyDown(e)}/>
                </Form.Group>
                </Form> 
            </Col>
            { ( selectedStart && selectedEnd)
                ? 
                (!(selectedStart > selectedEnd) ?
                <Col>
                    <Button variant="success" onClick={onClickSearch}>Поиск</Button>
                </Col>
                :
                <></>
                )
                :
                <Col>
                    <Button variant="success" onClick={onClickSearch}>Поиск</Button>
                </Col>
            }
        </Row>
        <Row className='mt-2'>
            { ( selectedStart && selectedEnd && (selectedStart > selectedEnd)) &&
                <span style={{color:'red', textAlign:"left"}}><i>* дата и время начала логов не могут быть позже даты и времени окончания</i></span>
            }
        </Row>

        <hr className='hr5px'/>

        <Row>
        <Col xs={10} style={{textAlign:'left', color:"white"}}>Всего <b>{logs.count}</b> значений. Всего {logs.maxPage} стр. (по {logs.limit} значений на странице). Номер текущей стр. - {page}</Col>
        <Col xs={2} style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Pagination style={{textAlign:"right"}}>
                {
                ( page === 1 )
                ?
                <Pagination.Prev disabled/>
                :
                <Pagination.Prev onClick={prevPage}/>
                }

                <Pagination.Item disabled>{page}</Pagination.Item>
                {
                ( page >= logs.maxPage )
                ?
                <Pagination.Next disabled/>
                :
                <Pagination.Next onClick={nextPage}/>
                }
            </Pagination>
        </Col>
        </Row>
        { (logs.log && logs.log.length > 0) ?

        <div style={{maxHeight:"80vh", overflowY:"scroll"}} >
            <Row style={{backgroundColor:"lightgray", borderBottom:"2px solid gray"}}>
                <Col >tstamp на log-сервере</Col>
                <Col>tstamp на источнике</Col>
                <Col>Источник логов</Col>
                <Col xs={6}>Текст лога</Col>
                <Col>Категория соощений</Col>
                <Col>Уровень серьёзности</Col>
                <Col>tag</Col>
            </Row>
                {logs.log.map((log) => (
                    <Row key={log.id} style={{backgroundColor:"white", borderBottom:"1px solid lightgray"}}>
                        <Col style={{borderRight:"1px solid lightgray"}}>{log.timestamp}</Col>
                        <Col style={{borderRight:"1px solid lightgray"}}>{log.remotetimestamp}</Col>
                        <Col style={{borderRight:"1px solid lightgray"}}>{log.hostname}</Col>
                        <Col style={{borderRight:"1px solid lightgray", overflowWrap: "break-word"}} xs={6}>{log.content}</Col>
                        <Col style={{borderRight:"1px solid lightgray"}} title={log.facilitytitle}>{log.facility}</Col>
                        <Col style={{borderRight:"1px solid lightgray"}} title={log.severitytitle}>{log.severity}</Col>
                        <Col>{log.tag}</Col>
                    </Row>
                    )    
                )}
        </div>

        :
        <h2 style={{color:"white"}}>Нет информации для отображения</h2>

        }


        </Container>
        </div>
    
        </>


    )
}

export default App;